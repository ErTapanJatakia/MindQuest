# MindQuest V1 binary SBOM and DEX triage — 2026-12-03

## Artifact identity

- Signed candidate workflow run: [46992361466](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46992361466)
- Candidate source commit: `83e2b390cd51fd5d3d684a650da966c6c04bfbd7`
- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`
- Binary SBOM workflow run: [47005129751](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47005129751)
- SBOM artifact: `mindquest-v1-apk-bound-sbom` (artifact ID `15671074006`)
- Generator: OWASP blint 4.0.1, checksum-verified standalone release
- SBOM format: CycloneDX 1.7
- SBOM SHA-256: `d132a876c55a3c0fafc8a289c7dbddce340c6fe9c75a4dc5b41fb6ad4800fee9`
- DEX callgraph SHA-256: `494c4d2f53c102b4d70495428107bd55fe44bd878ca7040e2426fab8471c8b3d`

The workflow downloaded the original signed release artifact and verified its APK SHA-256 before scanning. It checked out the exact source commit used to build the APK, verified the release runtime dependency set from that commit's Gradle lockfile, and bound the CycloneDX root application component to the APK hash and candidate run ID. No APK rebuild or re-signing occurred.

## Reconciled binary and runtime inventory

The final CycloneDX BOM contains three components:

| Component | Version | Evidence |
|---|---:|---|
| `classes.dex` | `0.1.0` | Detected by deep post-build DEX analysis |
| `org.jetbrains.kotlin:kotlin-stdlib` | `2.4.21` | Exact candidate source commit's `releaseRuntimeClasspath` lockfile |
| `org.jetbrains:annotations` | `13.0` | Exact candidate source commit's `releaseRuntimeClasspath` lockfile |

The Gradle lockfile check verified that these are the two and only two entries marked for `releaseRuntimeClasspath` in the candidate source commit. The DEX callgraph includes Kotlin runtime classes and JetBrains annotation symbols, which is consistent with the resolved runtime set.

The DEX callgraph contains 12,626 nodes and 32,377 edges. The broad source/repository SBOM remains a separate artifact because it includes build, lint, test and workflow dependencies; it must not be mistaken for the app runtime inventory.

This is a reconciled APK-bound inventory, not a claim that binary analysis alone can recover every original library boundary after code merging and metadata stripping.

## Blint behavioural indicators

### `ANDROID_WEBVIEW_UNSAFE`

- Blint classification: medium.
- Reported call: `android.webkit.WebSettings.setJavaScriptEnabled`.
- Callgraph caller: `com.mindquest.app.MainActivity.onCreate`.

**Disposition: intentional application behaviour with documented compensating controls; retain as a security consideration.** JavaScript is required for the bundled offline game UI. Existing source review documents the relevant boundaries: remote navigation is blocked, file and content access are disabled, no JavaScript/native bridge is exposed, popups and multiple windows are disabled, mixed content is blocked, and WebView debugging is disabled. The CodeQL JavaScript-enabled WebView result remains visible and must not be silently treated as a closed GitHub alert.

### `ANDROID_REFLECTION`

- Blint classification: medium.
- Reported call: `java.lang.Class.forName`.
- Callgraph callers include Kotlin runtime classes such as `kotlin.internal.jdk7.JDK7PlatformImplementations$ReflectSdkVersion`, `kotlin.internal.jdk8.JDK8PlatformImplementations$ReflectSdkVersion`, and Kotlin JVM reflection/intrinsics helpers.

**Disposition: Kotlin runtime compatibility/reflection paths, not an app-specific dynamic class-loading feature identified in this review.** This is a static indicator, not proof of malicious behaviour. Preserve the result in the evidence record.

### HTTP service reference

Blint catalogued an `HttpURLConnection` service reference. The DEX callgraph exposes Kotlin standard-library URL helper methods (`kotlin.io.TextStreamsKt.readBytes(URL)` and `readText(URL, Charset)`) leading to `URL.openStream()`; no app-origin caller to those helpers was identified in the exported callgraph. The signed APK manifest has no declared permissions, including no `INTERNET` permission, and the separate browser offline-network regression passed.

**Disposition: library API capability/reference, not evidence of an active app network request.** Keep the service record visible; do not claim network behaviour is impossible solely from this static result.

## Overall disposition and remaining work

| Area | Result |
|---|---|
| Exact APK hash binding | Verified |
| CycloneDX structure | Valid CycloneDX 1.7 |
| Candidate source commit binding | Verified |
| Release runtime dependency set | Two exact Gradle-locked components reconciled |
| Deep DEX callgraph | Generated |
| WebView JavaScript indicator | Expected behaviour; compensating controls documented; alert disposition remains separate |
| Kotlin reflection indicator | Attributed to Kotlin runtime paths |
| HTTP service reference | Kotlin standard-library capability; no app-origin caller identified |
| Malware reputation / sandbox analysis | Still required |

This report is limited to the exact APK SHA-256 above. It is not a malware-free verdict, independent certification, or RuStore acceptance statement.
