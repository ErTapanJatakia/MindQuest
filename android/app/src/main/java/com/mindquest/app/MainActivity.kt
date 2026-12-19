package com.mindquest.app

import android.app.Activity
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.view.WindowInsets
import android.view.View
import android.widget.FrameLayout
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.window.OnBackInvokedCallback

class MainActivity : Activity() {
    private var gameView: WebView? = null
    // Keep API 33 callback instances as Object/Any in this API 23-loadable class.
    private var backCallback: Any? = null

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
        // Keep the WebView inside a native safe-content rectangle. This prevents
        // fixed-position web content from drawing beneath transparent system bars.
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
    }

    override fun onPause() {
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
