# Android platform security and compatibility decision

**Status:** Mitigated by the V1 minimum-platform policy; verify in the rebuilt APK  
**Decision:** Set `minSdk = 30` (Android 11) and retain `targetSdk = 35`.

## Rationale

The MobSF release-candidate assessment flagged support for Android 6.0–6.0.1 because those legacy OS releases do not receive current security updates. The repository's prior API 23 compatibility decision also left the app installable on Android 6 through Android 10. MindQuest is an offline quiz/game application and does not require that legacy device range for its core functionality.

The minimum supported Android version is therefore raised to Android 11 / API 30. This is a deliberate compatibility/security trade-off: Android 6–10 devices will no longer be eligible to install the app. The release workflows and source audit must enforce the same floor, and the final merged APK must be checked for `minSdkVersion=30`.

## StrandHogg 2.0 and legacy platform exposure

Android's platform-level mitigation for StrandHogg 2.0 is available from Android 11 / API 30. A modern `targetSdk` does not backport operating-system security patches to older Android releases.

With `minSdk = 30`, the distributed package will not install on Android 6–10, removing those unsupported OS versions from the app's supported installation range. This is a platform-compatibility mitigation, not a claim that all Android security risks are eliminated.

Official guidance: https://developer.android.com/privacy-and-security/risks/strandhogg

## Retained application controls

1. Keep the manifest limited to the single launcher activity unless a separately reviewed feature requires another component.
2. Keep the launcher activity's intent filter limited to MAIN and LAUNCHER.
3. Do not add task-affinity or task-reparenting behaviour without a focused security review.
4. Keep backup disabled and cleartext traffic disabled.
5. Keep WebView obscured-touch filtering enabled to reduce overlay/tapjacking click-through risk; this is a UI-layer control, not a substitute for OS patches.
6. Continue static manifest/security audits and inspect the merged release manifest and APK before release.
7. Treat the MobSF Janus warning as a legacy signing-scheme heuristic requiring exact-platform interpretation; the final APK retains v2/v3 signatures, and the API 30 minimum excludes the old Android 5–8 platform range described by that warning.

## Verification requirements

- The Gradle `minSdk` value is 30 or higher.
- The manifest audit fails if the minimum is below API 30.
- Both Android validation workflows assert `sdkVersion:'30'` and record `min_sdk=30`.
- Rebuild and inspect the exact signed APK; do not transfer the old APK's scanner verdict to a changed binary.
- Re-run MobSF and malware scanning against the new APK SHA-256.

## Reassessment trigger

Reconsider the minimum only if a material business requirement emerges to support Android 6–10. Any lowering of the API 30 floor requires an explicit product/security review, a documented risk acceptance and renewed scanner review.
