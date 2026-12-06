package com.mindquest.app

import android.app.Activity
import android.app.AlertDialog
import android.content.Context
import ru.rustore.sdk.appupdate.manager.RuStoreAppUpdateManager
import ru.rustore.sdk.appupdate.manager.factory.RuStoreAppUpdateManagerFactory
import ru.rustore.sdk.appupdate.listener.InstallStateUpdateListener
import ru.rustore.sdk.appupdate.model.AppUpdateOptions
import ru.rustore.sdk.appupdate.model.AppUpdateType
import ru.rustore.sdk.appupdate.model.InstallStatus
import ru.rustore.sdk.appupdate.model.UpdateAvailability

/**
 * Lifecycle-scoped RuStore in-app update handling.
 *
 * Only FLEXIBLE updates are started or completed. RuStore owns its confirmation
 * screens; the app never silently downloads or installs an update.
 */
internal class RuStoreUpdateCoordinator(
    private val activity: Activity
) {
    private var manager: RuStoreAppUpdateManager? = null
    private var listenerRegistered = false
    private var installDialog: AlertDialog? = null
    private var flowActive = false

    private val installStateListener = InstallStateUpdateListener { state ->
        if (state.installStatus == InstallStatus.DOWNLOADED) {
            activity.runOnUiThread {
                preferences().edit().putBoolean(KEY_FLOW_ACTIVE, false).apply()
                flowActive = false
                showInstallReadyPrompt()
            }
        }
    }

    fun onResume() {
        if (activity.isFinishing || activity.isDestroyed) return
        val updateManager = getManager() ?: return
        if (!listenerRegistered) {
            runCatching {
                updateManager.registerListener(installStateListener)
                listenerRegistered = true
            }
        }
        checkForUpdate(updateManager)
    }

    fun onPause() {
        val updateManager = manager
        if (listenerRegistered && updateManager != null) {
            runCatching { updateManager.unregisterListener(installStateListener) }
            listenerRegistered = false
        }
        installDialog?.dismiss()
        installDialog = null
    }

    fun onDestroy() {
        onPause()
        manager = null
    }

    private fun getManager(): RuStoreAppUpdateManager? {
        manager?.let { return it }
        return runCatching {
            RuStoreAppUpdateManagerFactory.create(activity).also { manager = it }
        }.getOrNull()
    }

    private fun checkForUpdate(updateManager: RuStoreAppUpdateManager) {
        val prefs = preferences()
        val now = System.currentTimeMillis()
        val active = flowActive || prefs.getBoolean(KEY_FLOW_ACTIVE, false)
        val lastCheck = prefs.getLong(KEY_LAST_CHECK_AT, 0L)
        if (!active && lastCheck > 0L && now - lastCheck < CHECK_INTERVAL_MS) return

        updateManager.getAppUpdateInfo()
            .addOnSuccessListener { info ->
                prefs.edit().putLong(KEY_LAST_CHECK_AT, System.currentTimeMillis()).apply()
                when (info.installStatus) {
                    InstallStatus.DOWNLOADED -> {
                        flowActive = false
                        prefs.edit().putBoolean(KEY_FLOW_ACTIVE, false).apply()
                        showInstallReadyPrompt()
                    }
                    InstallStatus.DOWNLOADING, InstallStatus.PENDING -> {
                        flowActive = true
                        prefs.edit().putBoolean(KEY_FLOW_ACTIVE, true).apply()
                    }
                    InstallStatus.FAILED, InstallStatus.DOWNLOAD_INTERRUPTED -> {
                        flowActive = false
                        prefs.edit().putBoolean(KEY_FLOW_ACTIVE, false).apply()
                    }
                    else -> {
                        if (info.updateAvailability == UpdateAvailability.UPDATE_AVAILABLE) {
                            maybeStartFlexibleFlow(updateManager, info)
                        } else if (
                            info.updateAvailability == UpdateAvailability.DEVELOPER_TRIGGERED_UPDATE_IN_PROGRESS
                        ) {
                            flowActive = true
                            prefs.edit().putBoolean(KEY_FLOW_ACTIVE, true).apply()
                        } else {
                            flowActive = false
                            prefs.edit().putBoolean(KEY_FLOW_ACTIVE, false).apply()
                        }
                    }
                }
            }
            .addOnFailureListener {
                // RuStore may be absent, outdated or unauthenticated. Updates are optional.
            }
    }

    private fun maybeStartFlexibleFlow(
        updateManager: RuStoreAppUpdateManager,
        info: ru.rustore.sdk.appupdate.model.AppUpdateInfo
    ) {
        val prefs = preferences()
        val now = System.currentTimeMillis()
        val lastPrompt = prefs.getLong(KEY_LAST_PROMPT_AT, 0L)
        if (lastPrompt > 0L && now - lastPrompt < CHECK_INTERVAL_MS) {
            flowActive = false
            prefs.edit().putBoolean(KEY_FLOW_ACTIVE, false).apply()
            return
        }

        // Record the prompt before opening RuStore UI to prevent rapid re-entry.
        prefs.edit()
            .putLong(KEY_LAST_PROMPT_AT, now)
            .putBoolean(KEY_FLOW_ACTIVE, true)
            .apply()
        flowActive = true

        val options = AppUpdateOptions.Builder()
            .appUpdateType(AppUpdateType.FLEXIBLE)
            .build()
        updateManager.startUpdateFlow(info, options)
            .addOnSuccessListener { resultCode ->
                val accepted = resultCode == Activity.RESULT_OK
                flowActive = accepted
                prefs.edit().putBoolean(KEY_FLOW_ACTIVE, accepted).apply()
            }
            .addOnFailureListener {
                flowActive = false
                prefs.edit().putBoolean(KEY_FLOW_ACTIVE, false).apply()
            }
    }

    private fun showInstallReadyPrompt() {
        if (activity.isFinishing || activity.isDestroyed || installDialog?.isShowing == true) return
        installDialog = AlertDialog.Builder(activity)
            .setTitle("MindQuest update ready / Обновление готово")
            .setMessage(
                "A new version has been downloaded. Install and restart MindQuest now?\n\n" +
                    "Новая версия загружена. Установить её и перезапустить MindQuest?"
            )
            .setPositiveButton("Install / Установить") { _, _ ->
                val updateManager = getManager() ?: return@setPositiveButton
                val options = AppUpdateOptions.Builder()
                    .appUpdateType(AppUpdateType.FLEXIBLE)
                    .build()
                updateManager.completeUpdate(options).addOnFailureListener {
                    // Keep the downloaded update available for the next foreground session.
                }
            }
            .setNegativeButton("Later / Позже", null)
            .create()
        installDialog?.setOnDismissListener { installDialog = null }
        installDialog?.show()
    }

    private fun preferences() =
        activity.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE)

    private companion object {
        const val PREFERENCES_NAME = "mindquest_rustore_app_update"
        const val KEY_LAST_CHECK_AT = "last_check_at_ms"
        const val KEY_LAST_PROMPT_AT = "last_prompt_at_ms"
        const val KEY_FLOW_ACTIVE = "flow_active"
        const val CHECK_INTERVAL_MS = 24L * 60L * 60L * 1000L
    }
}
