# Android application shell

The Android module is a minimal Kotlin Activity hosting the locally bundled game assets. The canonical web source remains in the repository's `app/` directory and is included as APK assets through the Gradle source set.

## Current configuration

- Application ID: `com.mindquest.app`
- Minimum SDK: 30 (Android 11)
- Compile / target SDK: 35
- Java / Kotlin target: 17
- Runtime permission prompts: none requested
- Manifest network permission: `android.permission.INTERNET` only, for native RuStore SDK service requests
- WebView: local APK asset entry point only; no JavaScript bridge; no external navigation; `connect-src 'none'` remains enforced.

## Build prerequisites

Install JDK 17 and Android SDK Platform 35. The project pins Android Gradle Plugin 9.5.0, Kotlin Gradle Plugin 2.4.21 (AGP built-in Kotlin integration), and Gradle 9.6.0 through the checked-in wrapper. The V1.1 feature branch includes the RuStore Reviews SDK; its dependency graph and SHA-256 verification metadata must be refreshed and scanned before merge. The final gated Android build and merged-manifest validation remain pending. `android/gradle.properties` establishes UTF-8/heap, AndroidX and Kotlin style defaults.

### Verified Gradle wrapper

The checked-in Gradle wrapper is pinned to Gradle 9.6.0 with its official distribution SHA-256 checksum. Java 17 is the configured build runtime. The repository contains all four wrapper artifacts; `android/gradlew` is committed with executable mode (`100755`).

The workflow is a one-time bootstrap, restricted to manual dispatch on `main`, and does not build the APK or enable general CI. No local Gradle installation or paid cloud subscription was needed. Do not hand-create or substitute the wrapper JAR or scripts.

From this directory, invoke the checked-in wrapper to build the debug APK when the planned Android validation batch is authorized:

```sh
./gradlew :app:assembleDebug
```

**Current validation boundary:** wrapper generation and checksum validation are confirmed; Kotlin compilation, Android resource processing, APK assembly, APK inspection and device testing have not yet been run.

The debug APK is a development artifact only. A production RuStore package must be built as a signed release APK or AAB in accordance with RuStore's current requirements. Signing keys and passwords must never be committed to this repository.

### Release signing hygiene

Release signing is intentionally not configured in the checked-in Gradle file. Before a release build is enabled, select the exact RuStore artifact format and signing requirements for the target submission, then provide the signing configuration through CI-protected secrets or an untracked local properties file. Never put keystore passwords, private keys or signing properties in source control, command-line arguments, build logs or screenshots. The repository ignore rules cover `*.jks`, `*.keystore`, `*.p12`, `*.pfx` and `android/keystore.properties`; verify `git status --ignored` and the staged file list before any signing-related commit. Keep a secure, access-controlled backup of the release keystore and document its owner and recovery process outside this repository.

The V1.1 feature branch is configured as `versionCode 2` / `versionName 1.1.0`. The signed V1 candidate remains on `main` at versionCode 1 and is not modified by this branch. Increment the version code for every subsequent published Android update. The V1.1 release artifact is not yet built, signed or inspected.




## RuStore Reviews SDK (V1.1)

- SDK: `ru.rustore.sdk:review:10.5.2`; Maven repository: `https://nexus-external.rustore.ru/repository/maven-rustore-exposed`.
- The native review request is considered after three verified completed rounds. A small local counter is persisted on-device; the Activity reads it using native-to-JavaScript `evaluateJavascript` polling. No `addJavascriptInterface` bridge is exposed.
- Review attempts are locally throttled to at most once per 24 hours. RuStore decides whether its unchanged review form appears. Failures are silent and do not interrupt gameplay; there is no custom rate button or pre-prompt.
- The only declared Android permission is `android.permission.INTERNET`, used by the native RuStore SDK. The bundled WebView remains offline-only: `connect-src 'none'`, the local-document navigation allowlist, and all existing WebView hardening remain in force.
- The privacy policy and localized in-app privacy/help text disclose the eligibility request and the resolved SDK dependency graph's RuStore analytics/metrics components. Their internal data-field inventory is not enumerated in the public integration guide; RuStore controls their processing. MindQuest does not provide answers or gameplay scores to those components.
- The live form requires the app to be published in RuStore, a signed-in RuStore user and a supported RuStore client; those store-side conditions cannot be validated before publication.

## Security note

The WebView needs local file access to load `file:///android_asset/index.html`. Content access, cross-file-origin access, universal file-origin access, mixed content and external navigation are restricted. Reassess this boundary during the Android source review and device QA.


## WebView lifecycle and navigation boundary

- The permitted document destination is the bundled `file:///android_asset/index.html` entry point. Hash-based in-app state remains supported; other destinations are rejected. On API 24 and newer, the request callback also rejects all subframe navigations through `isForMainFrame`. The legacy string callback remains as a defensive compatibility override; supported Android versions are API 30 and newer and use the request callback with explicit main-frame enforcement.
- WebView content debugging is explicitly disabled. JavaScript remains enabled only because the bundled game requires it; cross-file-origin access, universal file-origin access, content-provider access, pop-up windows and mixed content remain disabled.
- The Activity pauses/resumes WebView timers with its lifecycle and stops/destroys the WebView when the Activity is destroyed.
- These are source-level controls. Confirm behaviour against the built APK and supported Android versions during the deferred Android QA stage.


## Android system back compatibility

- Android 13 (API 33) and newer register a platform `OnBackInvokedCallback` through `OnBackInvokedDispatcher` at default priority. It handles the committed system-back action by navigating WebView history when available and otherwise finishing the Activity.
- This is dispatcher integration, not a custom predictive-back animation: the Activity does not implement `OnBackAnimationCallback` progress, cancellation or gesture-preview handling. OS-provided predictive-back presentation and callback timing must be confirmed on supported devices.
- Android 11 and 12 (API 30–32) retain the legacy Activity back callback. The API 33+ callback is unregistered when the Activity is destroyed.
- This back-handling implementation uses platform APIs and does not add an AndroidX dependency. The RuStore Reviews SDK is a separate native dependency in the V1.1 branch. Device/gesture behaviour remains unverified until Android runtime QA.


## Android 15 edge-to-edge layout

- For API 35 and newer, the WebView applies system-bar and display-cutout insets as content padding. This keeps the game interface inside the safe visible area while retaining the platform edge-to-edge window behaviour.
- The inset listener is only installed on API 35+, matching the target-SDK edge-to-edge enforcement boundary. This layout code adds no AndroidX dependency or additional manifest permission.
- Rendering around gesture navigation, three-button navigation, cutouts and keyboard/IME remains subject to runtime platform validation.


- The same API 35+ safe-inset calculation includes the on-screen keyboard (IME), so the WebView's usable area can respond when Android displays the keyboard.


- The application manifest explicitly enables Android's platform back-invoked callback dispatch, matching the API 33+ `OnBackInvokedDispatcher` implementation in `MainActivity`.


## Launcher icon resource compatibility

- Android 8.0 (API 26) and newer use a native adaptive launcher icon with a separate foreground mark and the existing dark-navy background colour.
- Android 11 and newer use the supported launcher icon resources; older vector fallbacks remain in the package but are outside the supported OS range.
- The manifest references the version-qualified `@mipmap/ic_launcher` resource for both standard and round launcher icon slots. Resource compilation and launcher rendering remain unverified until Android validation.


## Android keyboard/IME window configuration

- The launcher Activity declares `android:windowSoftInputMode="adjustResize"` so the Android 15+ edge-to-edge window can receive and dispatch IME insets to the WebView container. The Activity's API 35+ inset listener includes the IME alongside system bars and display cutouts.
- This is a source-level configuration alignment. Keyboard opening, dismissal, animation and viewport behaviour still require runtime validation on supported Android versions.


### Legacy WebView navigation callback defence
- The legacy `shouldOverrideUrlLoading(WebView, String)` override remains as a defensive fallback, while supported Android 11+ devices use the request callback with explicit main-frame enforcement.
- Both callback paths share one URI predicate: only `file:///android_asset/index.html` is permitted, optional URL fragments remain usable for in-app state, and query strings are rejected.


## Automated Android source-boundary audit

The web/content CI now runs `npm run audit:android-webview` when Android sources change and on every pull request. This static regression gate checks:

- WebView debugging remains disabled; only the bundled app needs JavaScript and DOM storage.
- Content-provider access, cross-file-origin access, universal file-origin access, automatic JavaScript windows, multiple windows and mixed content remain disabled.
- No JavaScript-to-native bridge or remote HTTP(S) document load is introduced.
- Both API 23 legacy and API 24+ navigation callbacks enforce the bundled `file:///android_asset/index.html` allowlist; modern callbacks reject subframes.
- Activity pause/resume pairs WebView lifecycle and timers; destruction stops loading, pauses, detaches and destroys the WebView.
- API 33+ back callback registration is guarded and unregistered; legacy back handling remains for earlier APIs.
- API 35+ insets account for system bars, display cutouts and the IME.
- Application ID, min/target SDK, Gradle plugin versions, Gradle wrapper distribution and canonical asset source remain pinned.

This is a static source/configuration audit. It does not compile Kotlin, run Gradle, assemble an APK, inspect a binary, exercise Android framework callbacks or replace emulator/platform validation. The final Android workflow remains deferred until the feature scope is complete.
