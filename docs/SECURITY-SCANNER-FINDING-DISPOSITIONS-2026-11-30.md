# Security Scanner Finding Dispositions — 2026-11-30

**Evidence reviewed:** MindQuest Security Assurance run [46333312786](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46333312786), on main commit `82b385bfa4cda431d399f9389ecdd5076b8a82f4`.

This record covers the SARIF findings emitted by that run. It is not a claim that the complete historical GitHub Code Scanning alert inventory is empty; that inventory must still be checked independently before release.

## CodeQL: `java/android/websettings-javascript-enabled`

**Observed result:** one finding at `MainActivity.kt`, on the call that enables JavaScript.

**Disposition:** required capability with narrowly documented compensating controls; source-level suppression is applied to this exact call only.

The WebView hosts the application's bundled offline game, whose HTML/JavaScript is part of the application package. The native wrapper loads only `file:///android_asset/index.html`. The navigation allowlist rejects other documents and external destinations. The wrapper disables WebView debugging, file access, file-origin access, universal file-origin access, content-provider access, automatic JavaScript windows and multiple windows; mixed content is blocked. No JavaScript/native bridge is registered. The Android manifest does not declare Internet permission and disables cleartext traffic.

JavaScript is therefore needed for the shipped game runtime, not to execute remote or user-supplied code. Disabling it would break core gameplay. The CodeQL source suppression is deliberately attached to this one call and is not a global query exclusion.

**Revalidation conditions:** remove this disposition and reassess before introducing remote HTML/JavaScript, network-loaded game content, untrusted content sources, a JavaScript/native bridge, or broader WebView navigation/file/content permissions. Final APK and runtime checks remain mandatory.

## DevSkim: `DS137138` XML namespace warnings

**Observed results:** six warnings on Android XML namespace declarations using `http://schemas.android.com/apk/res/android` in the manifest and resource XML files.

**Disposition:** false positives, narrowly suppressed at the affected XML declaration lines.

The URI is the fixed Android XML namespace identifier used by the Android resource/manifest parser. It is not an HTTP endpoint, a fetch target, or an application network destination. The six inline suppressions are limited to those namespace declarations; the DevSkim rule remains enabled for the rest of the repository.

## Other SARIF results in the same run

- CodeQL JavaScript/TypeScript: zero results.
- OSV-Scanner: zero results.
- Trivy: zero results.
- CycloneDX source SBOM generation: completed successfully.
- OpenSSF Scorecard: completed successfully.

A zero-result SARIF file is limited to the scanner's configured coverage and is not proof of absence of all vulnerabilities. The exact release APK still requires its own build, SBOM reconciliation, signature/permission inspection, and manual MobSF assessment.
