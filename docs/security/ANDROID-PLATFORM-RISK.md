# Android platform security and compatibility decision

**Status:** Accepted product/security risk for the initial RuStore release  
**Decision:** Retain `minSdk = 23` (Android 6.0) and `targetSdk = 35`.

## Rationale

MindQuest is an offline quiz/game application. Retaining API 23 preserves compatibility with Android 6.0 and later devices, while raising the minimum to API 30 would exclude Android 6–10 devices. RuStore distribution does not, by itself, establish a need to raise the app's minimum SDK to API 30.

This is a deliberate compatibility decision, not a claim that every supported Android release has equivalent platform security.

## StrandHogg 2.0: residual legacy-device exposure

Android's official security guidance identifies Android 11 / API 30 as the platform level containing the OS patch for StrandHogg 2.0 and recommends `minSdkVersion="30"` when an application requires that OS-level protection.

MindQuest currently retains API 23. Consequently:

- Devices running Android 11 / API 30 or later receive the relevant OS-level platform fix.
- Devices running Android 6.0 through Android 10 (API 23–29) do not gain that OS fix merely because MindQuest targets API 35.
- `targetSdk` and `minSdk` serve different purposes. A modern target SDK does not backport operating-system security patches.
- The app's current single exported activity is the required MAIN/LAUNCHER entry point. This reduces component exposure but is not a substitute for the OS-level StrandHogg 2.0 fix.

Official guidance: https://developer.android.com/privacy-and-security/risks/strandhogg

## Compensating controls and release requirements

1. Keep the manifest limited to the single launcher activity unless a separately reviewed feature requires another component.
2. Keep the launcher activity's intent filter limited to MAIN and LAUNCHER.
3. Do not add task-affinity or task-reparenting behaviour without a focused security review.
4. Keep backup disabled and cleartext traffic disabled.
5. Enable WebView obscured-touch filtering to reduce overlay/tapjacking click-through risk; this is a UI-layer control, not an OS-level StrandHogg fix.
6. Continue static manifest/security audits and inspect the merged release manifest and APK before release.
7. Do not describe StrandHogg 2.0 as fully mitigated on Android 6–10. The residual risk must remain visible in security reporting.

## Reassessment trigger

Reconsider raising `minSdk` to API 30 if reliable RuStore/device analytics show that Android 6–10 users form a sufficiently small share of the active audience, or if MindQuest introduces authentication, payments, sensitive personal data, or remote privileged functionality that materially changes the threat model.

Any change to the approved API 23 floor requires an explicit product/security review and updated compatibility testing.
