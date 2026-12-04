# MindQuest V1 — Pre-publication Readiness Audit

**Audit date:** 4 December 2026  
**Baseline:** `main` at `153a022e566ac62702ae279169e01b7f9fa7c980`  
**Frozen candidate:** `com.mindquest.app` versionCode 1 / versionName 0.1.0  
**Candidate APK SHA-256:** `39b3bf2626748fec53da8717f9d55521434b805ca5b4feab7728441d2aac5a94`

This record tracks six publication workstreams. It is an engineering evidence record, not a store submission or owner declaration. No application source, signed APK, signing material, dependencies or build configuration are changed by this document.

## 1. English listing finalisation

**Status: COMPLETE — English listing copy owner-approved 4 December 2026.**

The existing English description accurately describes the inspected V1 feature set: five regions, five locales, four categories, three difficulty levels, 5/10/15-question rounds, ten themes, local best scores and offline play. It does not claim accounts, cloud sync, online gameplay, ads or purchases.

Proposed English short description:

> A free offline trivia challenge across five regions and five languages.

The English listing copy is owner-approved. Before console entry, validate the exact final character count and formatting in the live RuStore form. Keep claims limited to the frozen V1 candidate.

## 2. Multilingual editorial review

**Status: COMPLETE — owner sign-off received 4 December 2026.**

The owner confirms that linguistic review, proofreading and native-speaker sign-offs for all MindQuest V1 languages have been completed and approved, including the Russian and Spanish (Spain and Peru) listing and question-bank content. This owner confirmation closes the outstanding language-review gate. No further language-review or native-speaker sign-off is pending.

## 3. Age rating and in-game content declarations

**Status: source inventory and contextual historical-content risk triage complete; final RuStore developer declaration remains pending.**

The source inventory is **250 unique question IDs**:
- 150 canonical questions in `questions.js` (50 each for IN, RU and US).
- 100 staged regional questions in the four `staged-region-questions-batch-*.js` bundles (50 each for ES and PE).
- `app/index.html` loads the canonical bank, all four staged bundles and `activate-reviewed-region-bank.js`. The activation guard requires exactly 150 canonical plus 100 regional records, unique IDs and all five locale keys before exposing the 250-question bank. Therefore, the earlier 210 count was an incomplete identifier extraction and is superseded by this verified 250-ID inventory.

The source review identified historical-context candidates in the following areas: Indian independence and colonial-era history; Russian and European revolutions, invasions, sieges and battles; the American Civil War and abolition of slavery; the Spanish Civil War/Guernica and naval history; and Peruvian independence-era battles, uprisings and the War of the Pacific. Other lexical matches include the novel *War and Peace*, a medical-history reference to disease, and the constitutional phrase concerning voting rights based on sex. These are contextual references, not evidence of explicit sexual or graphic material.

The question-bank material is educational multiple-choice trivia. In the reviewed candidate wording, the historical references identify events, people, dates or outcomes; they do not provide graphic depictions, instructions for violence, celebration of harm, or encouragement to commit violent acts. This supports treating the references as non-graphic historical material. The owner separately attests that linguistic review, proofreading and native-speaker sign-offs for every V1 language are complete (4 December 2026); this audit records that attestation.

The staged ES/PE bank is included in the loaded application source and guarded activation bundle; it is not to be described as excluded from V1 merely because the questions are in files named “staged”. The frozen APK must remain the source of truth for what was actually signed and packaged.

**Provisional classification recommendation:** 6+ with the Violence content label declared conservatively because the product contains historical battle, invasion, siege and uprising references. No evidence in the reviewed content supports 12+ or higher solely on the basis of these non-graphic educational references. No separate Fear, Sex, Bad language, Drinking and smoking, or Drugs label is indicated by the reviewed source material. The In-game purchases label is not indicated by the inspected feature set.

This is an evidence-based recommendation, not a guarantee of RuStore's moderation decision. The developer must make the final console declaration against the exact uploaded APK and the current RuStore definitions. The full source inventory and locale structure have been checked. The owner separately confirms completed linguistic review, proofreading and native-speaker sign-offs for all V1 languages on 4 December 2026; this audit records that owner attestation and does not claim to reproduce the underlying linguistic review.

RuStore guidance:
- [RuStore age ratings](https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app/age-restrictions)
- [RuStore game content labels](https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app/content-warnings)
- [RuStore publication requirements](https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/requirement-apps)


## 4. Privacy and data-safety reconciliation

**Status: source-level reconciliation substantially completed; console declaration remains owner-controlled.**

Evidence reviewed:
- `PRIVACY-POLICY.md` and the in-app privacy statement describe local preferences and best-score records, with no account, advertising identifier, analytics SDK, telemetry service, cloud profile or gameplay backend.
- `android/app/src/main/AndroidManifest.xml` declares no Android permissions.
- `android/app/src/main/java/com/mindquest/app/MainActivity.kt` loads the bundled `file:///android_asset/index.html`, disables file/content access and remote WebView navigation, disables WebView debugging, and exposes no JavaScript/native bridge.
- The frozen candidate's prior binary inspection found no app-level network API use in the examined application code and a restrictive Content Security Policy with `connect-src 'none'`.

The privacy policy's local-storage description is consistent with the inspected implementation. Store data-safety answers must still be completed in the RuStore console against the exact uploaded APK and must distinguish application behaviour from independent store-platform processing. Do not claim that the distribution platform itself collects no data.

## 5. Accessibility documentation reconciliation

**Status: owner conformance attestation received; in-app Accessibility Statement preserved unchanged.**

The application owner has confirmed that they are a Chartered Engineer, personally audited the application, and certified it as conformant with WCAG 2.2 Level AA. This is recorded as the owner's professional conformance declaration. It is not represented as an independent third-party audit, W3C certification or W3C endorsement.

The current in-app Accessibility Statement is to remain exactly as published. No edits to `app/index.html`, no changes to the WCAG mark, and no changes to its existing placements are part of this readiness work. The owner has confirmed that no further audit detail is required for this stage. Supporting readiness records may reflect the owner's attestation, while avoiding invented test procedures, success-criterion results, assistive-technology coverage or audit dates that have not been supplied.

The audit scope available for this record is the application evaluated by the owner against WCAG 2.2 Level AA. A criterion-by-criterion evidence pack and detailed assistive-technology matrix were not supplied; this record does not fabricate them. The in-app statement itself remains untouched, including its existing disclosures and limitations.

## 6. GitHub security-alert inventory

**Status: four known OpenSSF Scorecard Code Scanning alerts confirmed open; full repository alert inventory remains unverified because the connected GitHub integration does not expose the required alert-list endpoints.**

Known evidence includes:
- Current-candidate MobSF (owner-confirmed), VirusTotal Detection/Zenbox, Hybrid Analysis and APK-bound CycloneDX SBOM evidence, all bound to the exact current APK SHA-256 and carrying their stated limitations.
- Earlier APKiD and DEX structural-validation results belong to a previous APK candidate and are not relied upon as current-candidate scan evidence.
- Mainline Web Validation #47267479952 completed successfully on current `main` (`4c33db03639e24283a120ae6033c84f8612a15dd`); the signed-candidate workflow #47261709806 and APK-bound SBOM workflow #47264763964 also completed successfully.
- Security Assurance #47257851689 passed on the PR #170 head; mainline Security Assurance #47256685657 passed on the parent application tree. PR #170 changed only release documentation.
- Existing recorded CodeQL WebView JavaScript finding is a deliberate requirement of the bundled offline game UI; remote navigation is blocked, file/content access is disabled and no JS/native bridge is exposed.
- Prior repository notes identify pinned-dependency and manifest findings with remediation evidence; their current alert-closure states require live verification.

The four known open Scorecard alerts are #74 Code-Review (High), #73 Maintained (High), #17 Branch-Protection (High) and #75 CII-Best-Practices (Low). The owner has explicitly deferred work on these four alerts; leave them open and unchanged, and do not alter branch-protection policy. These are repository-governance findings, not APK malware detections. The connected GitHub action set does not expose dedicated Code Scanning, Dependabot or Secret Scanning alert-list operations. An attempted direct Dependabot-alert endpoint was rejected as unsupported by the connector. Do not interpret that limitation as zero additional alerts: the complete Code Scanning, Dependabot and Secret Scanning inventory remains unverified and requires a supported GitHub Security tab/API view.

## 7. Binary preservation and scope control

The current signed V1 release candidate was built from `main` at `153a022e566ac62702ae279169e01b7f9fa7c980` by [workflow run #47261709806](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47261709806). Its APK-bound CycloneDX SBOM was generated by [workflow run #47264763964](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47264763964) and binds to the exact APK SHA-256 below. The APK is package `com.mindquest.app`, version `0.1.0` / versionCode `1`, minSdk 30, targetSdk 35, declares no Android permissions, and has a verified v3 signature using the established RSA-3072 release certificate.

Current-candidate external scan results supplied by the owner:
- MobSF: 100/100, Grade A, Low Risk (owner-confirmed for this exact candidate).
- Hybrid Analysis: 0/26 engines flagged; verdict Clean; threat score 0/100.
- VirusTotal Detection: 0 detections among 68 engines that processed the file; 8 engines were unable to process the file type.
- VirusTotal Zenbox: 1/100, Non Malicious; the report could not instrument or execute the APK, so it provides no dynamic-behaviour clearance.

These are favourable static/automated results, not a malware-free guarantee or independent security certification. All binary scan results above refer to the same exact APK SHA-256. The signed V1 candidate remains frozen; no rebuild is indicated by these results.
- APK SHA-256: `39b3bf2626748fec53da8717f9d55521434b805ca5b4feab7728441d2aac5a94`
- Package: `com.mindquest.app`
- Version: `0.1.0` / versionCode `1`
- Signing certificate SHA-256: `09ef1ad5d768c0e9550dcbcc6c7e7435c9d1d947cebc2b1452ed83d285180e83`

This audit record changes documentation only. Any actual application defect discovered later must be assessed separately against the frozen-candidate policy.

## 8. Release decision register

| Workstream | Current disposition | Remaining action |
|---|---|---|
| English listing | Owner-approved 4 December 2026 | Final console character/field validation |
| Russian and Spanish listings / all V1 language banks | Linguistic review, proofreading and native-speaker sign-offs owner-approved 4 December 2026 | No language-review action outstanding |
| Age rating/content labels | Contextual content review complete; recommendation is 6+ with Violence declared conservatively | Owner's final declaration in the RuStore console |
| Privacy/data safety | Source-level evidence aligned | Complete console questionnaire against exact APK |
| Accessibility | Owner attestation recorded; in-app statement unchanged | No further owner input required at this stage; retain statement and mark as-is |
| Four known Scorecard alerts | Open; owner-deferred and unchanged | No remediation now; retain open status |
| Complete repository security-alert inventory | Not fully verified | Full Code Scanning, Dependabot and Secret Scanning inventory still requires supported GitHub Security interface |

**Publication status: NOT READY.** The content-review recommendation is 6+ with Violence; the owner must make the final declaration in the RuStore console. The complete repository security-alert inventory and remaining store-console declarations are still unverified. Four known Scorecard alerts remain open by owner decision and are not being remediated at this stage. The owner-confirmed multilingual review and native-speaker sign-offs are recorded as complete.
