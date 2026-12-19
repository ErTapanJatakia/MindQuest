package com.mindquest.app

import android.app.Activity
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.view.WindowInsets
import android.view.View
import android.widget.FrameLayout
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.window.OnBackInvokedCallback
import ru.rustore.sdk.review.RuStoreReviewManagerFactory

class MainActivity : Activity() {
    private var gameView: WebView? = null
    // Keep API 33 callback instances as Object/Any in this API 23-loadable class.
    private var backCallback: Any? = null
    private val reviewPollHandler = Handler(Looper.getMainLooper())
    private var reviewPollingEnabled = false
    private val reviewPoll = object : Runnable {
        override fun run() {
            if (!reviewPollingEnabled) return
            val view = gameView ?: return
            // Read one bounded local milestone value from the bundled page. This is a
            // one-way native-to-JavaScript query; no JavaScript interface/bridge exists.
            view.evaluateJavascript(
                "(() => { const value = Number.parseInt(localStorage.getItem('mindquest.completedRounds') || '0', 10); return Number.isSafeInteger(value) && value > 0 ? value : 0; })()"
            ) { result ->
                result?.toIntOrNull()?.let(::considerReviewMilestone)
            }
            reviewPollHandler.postDelayed(this, REVIEW_POLL_INTERVAL_MS)
        }
    }

    private fun considerReviewMilestone(completedRounds: Int) {
        if (!reviewPollingEnabled || completedRounds < REVIEW_ROUND_THRESHOLD || isFinishing || isDestroyed) return
        val preferences = getSharedPreferences(REVIEW_PREFERENCES, MODE_PRIVATE)
        if (completedRounds <= preferences.getInt("last_seen_completed_rounds", 0)) return
        val now = System.currentTimeMillis()
        val lastAttempt = preferences.getLong("last_attempt_at_ms", 0L)
        if (lastAttempt > 0L && now - lastAttempt < REVIEW_ATTEMPT_INTERVAL_MS) return
        val saved = preferences.edit()
            .putInt("last_seen_completed_rounds", completedRounds)
            .putLong("last_attempt_at_ms", now)
            .commit()
        if (!saved) return

        // RuStore decides whether its unchanged review form is eligible to appear.
        // All failures are intentionally silent; gameplay continues without interruption.
        val manager = runCatching { RuStoreReviewManagerFactory.create(this) }.getOrNull() ?: return
        manager.requestReviewFlow()
            .addOnSuccessListener { reviewInfo ->
                if (!isFinishing && !isDestroyed) {
                    manager.launchReviewFlow(reviewInfo)
                        .addOnSuccessListener { }
                        .addOnFailureListener { }
                }
            }
            .addOnFailureListener { }
    }

    private fun startReviewMilestonePolling() {
        reviewPollingEnabled = true
        reviewPollHandler.removeCallbacks(reviewPoll)
        reviewPollHandler.post(reviewPoll)
    }

    private fun stopReviewMilestonePolling() {
        reviewPollingEnabled = false
        reviewPollHandler.removeCallbacks(reviewPoll)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        // Replace the launch-only theme before creating the game view.
        setTheme(R.style.AppTheme)
        super.onCreate(savedInstanceState)

        // The game is a bundled offline asset; remote WebView debugging is never needed.
        WebView.setWebContentsDebuggingEnabled(false)
        val webView = WebView(this)
        gameView = webView
        // Reject obscured touch events to reduce tapjacking/overlay click-through risk.
        // This is a UI-layer mitigation, not a substitute for OS-level security patches.
        webView.filterTouchesWhenObscured = true
        val webSettings = webView.settings
        webSettings.apply {
            // codeql[java/android/websettings-javascript-enabled] Required only for the bundled offline game; remote navigation is blocked, file/content access is disabled, and no JS/native bridge is exposed.
            setJavaScriptEnabled(true) // Required by the bundled game only.
            setDomStorageEnabled(true) // Local preferences and best score.
            // Android assets remain accessible through android_asset with file-system access disabled.
            setAllowFileAccess(false)
            setAllowFileAccessFromFileURLs(false)
            setAllowUniversalAccessFromFileURLs(false)
            setJavaScriptCanOpenWindowsAutomatically(false)
            setSupportMultipleWindows(false)
            mixedContentMode = android.webkit.WebSettings.MIXED_CONTENT_NEVER_ALLOW
        }
        // Content-provider access is not used by this offline game.
        webView.settings.setAllowContentAccess(false)
        webView.webViewClient = object : WebViewClient() {
            private fun isAllowedEntryPoint(uri: Uri): Boolean {
                // Permit only the bundled document; allow its fragment for in-app state.
                return uri.scheme == "file" &&
                    uri.host == null &&
                    uri.path == "/android_asset/index.html" &&
                    uri.query == null
            }

            @Deprecated("Deprecated by Android; retained for API 23 compatibility.")
            override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean {
                // API 23 does not provide WebResourceRequest or an isForMainFrame flag.
                return !isAllowedEntryPoint(Uri.parse(url))
            }

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean {
                return !request.isForMainFrame || !isAllowedEntryPoint(request.url)
            }
        }
        // Give the WebView a native parent whose child bounds can be inset
        // independently of the WebView's own CSS viewport and fixed-position layers.
        val contentRoot = FrameLayout(this)
        val webViewLayout = FrameLayout.LayoutParams(
            FrameLayout.LayoutParams.MATCH_PARENT,
            FrameLayout.LayoutParams.MATCH_PARENT
        )
        contentRoot.addView(webView, webViewLayout)
        setContentView(contentRoot)

        // Android 15+ enforces edge-to-edge for apps targeting API 35.
        // Keep API 30 inset APIs outside this API 23-loadable class.
        if (Build.VERSION.SDK_INT >= 35) {
            contentRoot.setOnApplyWindowInsetsListener { _, insets ->
                Api30WindowInsetsHandler.apply(webView, insets)
            }
            contentRoot.requestApplyInsets()
        }

        webView.loadUrl("file:///android_asset/index.html")

        // Android 13+ predictive-back types are isolated in an API-specific helper.
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val callback = Api33BackHandler.createCallback {
                if (webView.canGoBack()) {
                    webView.goBack()
                } else {
                    finish()
                }
            }
            backCallback = callback
            Api33BackHandler.register(this, callback)
        }
    }

    override fun onResume() {
        super.onResume()
        gameView?.let { view ->
            // Reassert the denial on each lifecycle path before using the WebView.
            view.settings.setAllowContentAccess(false)
            view.onResume()
            view.resumeTimers()
        }
        startReviewMilestonePolling()
    }

    override fun onPause() {
        stopReviewMilestonePolling()
        gameView?.let { view ->
            view.settings.setAllowContentAccess(false)
            view.onPause()
            view.pauseTimers()
        }
        super.onPause()
    }

    @Deprecated("Deprecated by Android; retained for Android 6.0–12 compatibility.")
    override fun onBackPressed() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            val view = gameView
            if (view == null) {
                super.onBackPressed()
            } else {
                view.settings.setAllowContentAccess(false)
                if (view.canGoBack()) {
                    view.goBack()
                } else {
                    super.onBackPressed()
                }
            }
        }
    }

    override fun onDestroy() {
        stopReviewMilestonePolling()
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            backCallback?.let { callback ->
                Api33BackHandler.unregister(this, callback)
            }
            backCallback = null
        }
        val viewToDestroy = gameView
        gameView = null
        if (viewToDestroy != null) {
            viewToDestroy.settings.setAllowContentAccess(false)
            viewToDestroy.stopLoading()
            viewToDestroy.onPause()
            viewToDestroy.removeAllViews()
            viewToDestroy.destroy()
        }
        super.onDestroy()
    }

    private companion object {
        const val REVIEW_POLL_INTERVAL_MS = 15_000L
        const val REVIEW_ROUND_THRESHOLD = 3
        const val REVIEW_ATTEMPT_INTERVAL_MS = 24L * 60L * 60L * 1000L
        const val REVIEW_PREFERENCES = "mindquest_rustore_review"
    }
}

// API 30 introduced typed window-inset APIs. Keep all references in a separate class
// that is reached only from an API 35+ guarded call site.
@android.annotation.TargetApi(30)
private object Api30WindowInsetsHandler {
    fun apply(content: View, insets: WindowInsets): WindowInsets {
        val safeInsets = insets.getInsets(
            WindowInsets.Type.systemBars() or
                WindowInsets.Type.displayCutout() or
                WindowInsets.Type.ime()
        )
        val layoutParams = content.layoutParams as FrameLayout.LayoutParams
        layoutParams.setMargins(
            safeInsets.left,
            safeInsets.top,
            safeInsets.right,
            safeInsets.bottom
        )
        content.layoutParams = layoutParams

        // The child now occupies only the safe content rectangle.
        return WindowInsets.CONSUMED
    }
}

// API 33 introduced the predictive-back dispatcher/callback classes. Keep those
// types out of MainActivity fields and method signatures to preserve API 23 loading.
@android.annotation.TargetApi(33)
private object Api33BackHandler {
    fun createCallback(onBack: () -> Unit): Any =
        OnBackInvokedCallback { onBack() }

    fun register(activity: Activity, callback: Any) {
        activity.onBackInvokedDispatcher.registerOnBackInvokedCallback(
            android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT,
            callback as OnBackInvokedCallback
        )
    }

    fun unregister(activity: Activity, callback: Any) {
        activity.onBackInvokedDispatcher.unregisterOnBackInvokedCallback(
            callback as OnBackInvokedCallback
        )
    }
}
