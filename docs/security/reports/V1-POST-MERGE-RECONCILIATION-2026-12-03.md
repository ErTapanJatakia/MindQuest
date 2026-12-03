# MindQuest V1 post-merge evidence reconciliation — 2026-12-03

**Scope:** Evidence refresh after merging PRs #146–#150 and inspecting the latest mainline security artifacts. Documentation-only; no application source, signed APK, signing material or release artifact is changed by this record.

## Consolidated repository state

- Main commit: `8a3428ab5d57551e781f95dea949e5f768bb4c4f` (PR #150 merge; GPG signature verified).
- PRs #146 (APKiD triage), #147 (APK-bound CycloneDX SBOM), #148 (post-merge evidence reconciliation), #149 (RuStore requirements reconciliation) and #150 (public release documentation cleanup): merged.
- Open pull requests: zero at the time of this refresh.
- [Web Validation #539](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47031411899): completed successfully on the current main commit.
- [Security Assurance #260](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47031412014): completed successfully on the current main commit. CodeQL Java/Kotlin, CodeQL JavaScript/TypeScript, Trivy, DevSkim, OSV and OpenSSF Scorecard jobs succeeded.
- PR #150 exact-head checks also succeeded: [Web Validation](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47027931428), [Security Assurance](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47027931362), [Dependency Review](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47027931104) and [Android Dependency Inventory](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47027931031).

## Exact signed candidate identity

- Package: `com.mindquest.app`
- Version: `0.1.0` (version code 1)
- Candidate workflow run: [46992361466](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46992361466)
- Candidate source commit: `83e2b390cd51fd5d3d684a650da966c6c04bfbd7`
- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`

The candidate remains frozen. These documentation changes do not rebuild or re-sign it.

## Latest mainline security artifact inspection

Artifacts from Security Assurance run [47031412014](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47031412014) were downloaded and their SARIF contents inspected:

| Scanner | SARIF result count |
|---|---:|
| CodeQL Java/Kotlin | 1 |
| CodeQL JavaScript/TypeScript | 0 |
| Microsoft DevSkim | 0 |
| Trivy filesystem | 0 |
| OSV Scanner | 0 |

The OSV job log confirms that three dependency lockfiles and 216 package entries were scanned, with zero vulnerabilities reported by that scan.

### Outstanding CodeQL Java/Kotlin result

- Rule: `java/android/websettings-javascript-enabled`
- Location: `android/app/src/main/java/com/mindquest/app/MainActivity.kt:34`
- SARIF message: JavaScript execution enabled in WebView.
- SARIF security-severity metadata: 7.8; warning level; medium precision.
- The SARIF result has no `suppressions` entry. The explanatory source comment does not remove the finding from the analysis output.
- This is an observed result in the latest SARIF artifact. It does not, by itself, establish the current state of the separate GitHub Security alert record.

The WebView is used for the bundled offline game entry point. Source review confirmed that remote navigation is blocked, file/content access is disabled, universal access from file URLs is disabled, JavaScript/native bridging is absent, popup/multiple-window support is disabled, mixed content is blocked, and WebView debugging is disabled. The bundled HTML applies a restrictive local-content policy; a static scan of `app/src/app.js` found no matches for common dynamic-HTML or dynamic-code sinks including `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval`, `new Function`, `srcdoc` or `javascript:`.

These controls reduce exposure but do not make the CodeQL result disappear or prove the absence of every WebView attack path. JavaScript remains necessary for the current game UI. Do not suppress or dismiss the finding merely to obtain a green dashboard. A defensible residual-risk disposition remains a release gate; any proposed source hardening must preserve gameplay and would require a new signed candidate if application code changes.

## Latest APK-bound CycloneDX artifact

- Generator workflow run: [47011602889](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47011602889)
- Artifact: `mindquest-v1-apk-bound-sbom`
- Artifact ID: `15674421606`
- Artifact archive SHA-256: `49185b7db75cce64f4db3985dd5d811c4d4018f1eb935e55c2ed50a52b5b7a6c`
- Internal `bom.cdx.json` SHA-256: `038442014e81276393ea01802bbb32fa9c1c7666d45b14e012ce4b1b7ebbd2e1`
- CycloneDX spec: 1.7
- Component count: 3
- Components:
  1. `classes.dex` — binary-derived DEX component
  2. `org.jetbrains.kotlin:kotlin-stdlib:2.4.21` — exact candidate `releaseRuntimeClasspath` lockfile
  3. `org.jetbrains:annotations:13.0` — exact candidate `releaseRuntimeClasspath` lockfile

The BOM root component is `com.mindquest.app@0.1.0` and carries the exact APK SHA-256 above. The archive ZIP integrity passed, the BOM parsed as JSON, and the embedded BOM digest matched the independently calculated SHA-256.

**Scope qualification:** This is a hybrid APK-bound inventory combining DEX evidence with the exact candidate source commit's locked release runtime dependencies. It is not a claim that binary analysis alone recovers all original library boundaries or every transitive component after code merging and metadata stripping.

## Exported-component reconciliation

The source manifest `android/app/src/main/AndroidManifest.xml` declares one exported Activity, `.MainActivity`, with a MAIN/LAUNCHER intent filter. The signed-release validation evidence also identifies one exported launcher component.

**Candidate manifest inventory:** one exported launcher Activity; no other exported activities, services, receivers or providers are declared in the reviewed app manifest.

MobSF's summary reports zero exported components. That conflicts with the manifest and release-validation evidence. The manifest inventory is therefore reconciled from primary source/build evidence, but the reason MobSF reports zero remains unknown. Preserve this as a scanner/report discrepancy; do not claim that the candidate has zero exported components.

## APKiD disposition

The Resources Confusion heuristic was manually explained for this exact APK: four distinct flat resource XML paths are repeated across resource-table and signing metadata entries, creating 12 raw path-string occurrences and crossing the heuristic threshold. This is an explained false positive for this candidate, not evidence of resource manipulation.

APKiD's DEX YARA-module issue remains a scanner-coverage limitation. It is not a clean DEX verdict. Unknown compiler identification is likewise non-identification, not a vulnerability.

## Remaining release gates

| Gate | Current status |
|---|---|
| Current mainline Web Validation and Security Assurance | Passed |
| Open PRs | Zero at this refresh |
| Signed candidate identity and signature | Previously verified; candidate remains frozen |
| MobSF static score | 100/100, Grade A, Low Risk; static-only result |
| APKiD Resources Confusion | Explained false positive for this exact APK |
| APKiD DEX YARA coverage | Limitation remains |
| APK-bound SBOM | Generated, independently inspected, hash-bound |
| WebView JavaScript CodeQL finding | One result remains in latest Java/Kotlin SARIF; residual-risk disposition required |
| Full GitHub Code Scanning / Dependabot alert inventory | Not verified; SARIF scan outputs are not a substitute for the full alert inventory |
| MobSF exported-component discrepancy | Manifest inventory reconciled; scanner's underlying reason unknown |
| Exact-hash malware reputation / sandbox checks | Not completed; no indexed public search results are not a clean verdict |
| RuStore listing and submission | Pending |

No third-party malware sandbox upload is claimed. No external scan result should be inferred from the lack of indexed public hash results.

---
This record contains only release security evidence.
