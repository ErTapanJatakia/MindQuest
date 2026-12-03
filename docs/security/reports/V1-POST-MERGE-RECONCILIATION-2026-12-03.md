# MindQuest V1 post-merge evidence reconciliation — 2026-12-03

**Scope:** Evidence refresh after merging PRs #146 and #147. Documentation-only; no application source, signed APK, signing material or release artifact was changed.

## Consolidated repository state

- Main commit: `6d2eb1c96af2df348f05e545d395282fe9b96d2a`
- PR #146 (APKiD triage): merged.
- PR #147 (APK-bound CycloneDX SBOM): merged.
- Open pull requests: zero.
- [Web Validation #530](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47017137415): completed successfully.
- [Security Assurance #253](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47017137373): completed successfully. CodeQL Java/Kotlin, CodeQL JavaScript/TypeScript, Trivy, DevSkim, OSV and OpenSSF Scorecard jobs succeeded.

## Exact signed candidate identity

- Package: `com.mindquest.app`
- Version: `0.1.0` (version code 1)
- Candidate workflow run: [46992361466](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46992361466)
- Candidate source commit: `83e2b390cd51fd5d3d684a650da966c6c04bfbd7`
- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`

The candidate remains frozen. The documentation changes do not rebuild or re-sign it.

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
| Consolidated main CI | Passed |
| Open PRs | Zero |
| Signed candidate identity and signature | Previously verified; candidate remains frozen |
| MobSF static score | 100/100, Grade A, Low Risk; static-only result |
| APKiD Resources Confusion | Explained false positive for this exact APK |
| APKiD DEX YARA coverage | Limitation remains |
| APK-bound SBOM | Generated, independently inspected, hash-bound |
| WebView JavaScript CodeQL alert | Intentional use and compensating controls documented; live alert state / final disposition not verified |
| MobSF exported-component discrepancy | Manifest inventory reconciled; scanner's underlying reason unknown |
| Full GitHub Code Scanning / Dependabot alert inventory | Not verified |
| Exact-hash malware reputation / sandbox checks | Not completed; no indexed public search results are not a clean verdict |
| RuStore listing and submission | Pending |

No third-party malware sandbox upload is claimed. No external scan result should be inferred from the lack of indexed public hash results.

---
This record contains only release security evidence.