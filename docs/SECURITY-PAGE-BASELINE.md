# GitHub Security Page and Repository Security Controls — MindQuest

**Review date:** 2026-12-03

## Purpose
Map GitHub Security tab and repository-level controls required before RuStore distribution. A workflow or policy document does not prove the corresponding repository setting is enabled.

## Current evidence

| Control | Status | Evidence / note |
|---|---|---|
| Vulnerability reporting contact | Met | SECURITY.md publishes cyber.litigation.advisor@gmail.com |
| Security Assurance workflow | Met | CodeQL, Semgrep, DevSkim, Trivy, OSV, Scorecard and source SBOM |
| Dependency inventory | Met (documented scope) | Source/repository inventory and separate APK-bound CycloneDX 1.7 inventory now exist; the latter is hash-bound to the frozen signed APK and explicitly states its hybrid DEX + releaseRuntimeClasspath coverage |
| Mainline scanner run | Met (execution) | Security Assurance run [47017137373](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47017137373) on `6d2eb1c96af2df348f05e545d395282fe9b96d2a` completed successfully |
| Private vulnerability reporting feature | Unverified | Security tab setting not readable by current integration |
| Dependabot alerts | Unverified | Alerts API unavailable to this review |
| Dependabot security updates | Unverified | Repository setting not readable |
| Secret scanning | Unverified | Repository setting and alert state not readable |
| Push protection | Unverified | Repository setting not readable |
| Code scanning alert queue | Unverified | SARIF uploads exist; Security tab alert state not directly verified |
| Branch protection / rulesets | Unverified | Rulesets API returned []; branch-protection endpoint returned 403 |
| DCO sign-off enforcement | Not enabled | Repository metadata reports web_commit_signoff_required=false |
| Required checks / reviews | Unverified | Must be read from repository Settings |
| Privileged MFA | Unverified | Account-level settings not exposed |

## Release-candidate static assessment update — 2026-12-03

| Evidence | Result | Scope / disposition |
|---|---|---|
| MobSF v4.6.9 Android static analysis | **100/100, Grade A, Low Risk** | Exact signed V1 candidate APK; SHA-256 recorded below |
| High / Medium / Info findings | 0 / 0 / 0 | MobSF summary page reports no findings in these severity buckets |
| Secure findings / hotspots | 2 / 0 | Includes tapjacking-prevention capability (MSTG-PLATFORM-9) |
| Malware permission matches | 0/25 | MobSF permission heuristic inventory |
| Other common permission matches | 0/44 | MobSF permission heuristic inventory |
| APKiD 3.2.0 — Resources Confusion | Explained false positive for this APK | Manual rule triage confirms four distinct resource XML paths are repeated across the resource table and signing metadata, producing 12 raw matches and crossing the heuristic threshold |
| APKiD DEX YARA issue | Scanner coverage limitation | DEX was identified but not recognised by APKiD's YARA module; not a malware verdict or a clean DEX assessment |
| Exported components | Inventory reconciled; scanner discrepancy retained | Source manifest and signed-release validation show one exported `MainActivity` with MAIN/LAUNCHER; MobSF reports zero exported components. The inventory is established from manifest evidence, but the reason for MobSF's differing summary remains unknown |

- Candidate APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`.
- Detailed MobSF report archive: [MobSF MindQuest v1 assessment](security/reports/MOBSF-MINDQUEST-V1-2026-12-02.md).
- APKiD scan evidence: [workflow run 47004192266](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47004192266).
- Manual APKiD rule and package-structure triage: [APKiD MindQuest V1 report](security/reports/APKID-MINDQUEST-V1-2026-12-03.md).
- Assessment is static only; it does not establish dynamic testing, malware sandbox execution, independent certification or store acceptance.
- Remaining follow-up: exported-component reconciliation, APK-bound SBOM and source inventory reconciliation, exact-hash malware checks and current Security-tab alert review.
- The owner-supplied PDF contains personal contact/certificate attributes; the public archive intentionally excludes those values.

## Required Security-page review
1. Security → Overview: inspect code scanning, Dependabot and secret scanning alerts.
2. Security → Code security: record private vulnerability reporting, Dependabot alerts/security updates, secret scanning and push protection availability/state.
3. Security → Code scanning: review SARIF findings and triage state; workflow success alone is insufficient.
4. Settings → Branches / Rules: verify PR review requirements, required status checks, stale approval dismissal, conversation resolution and direct-push restrictions.
5. Settings → Collaborators and teams: verify least privilege and periodic access review.
6. Account security: verify MFA for privileged maintainers.

Record date, setting, observed value, reviewer and evidence reference. If not readable, use Unverified. Never publish secrets or private vulnerability details. Review quarterly and after material repository changes.


## Post-merge V1 evidence refresh — 2026-12-03

The two security PRs are merged. The consolidated main-branch validation completed successfully on commit `6d2eb1c96af2df348f05e545d395282fe9b96d2a`:

- [Web Validation #530](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47017137415) — success.
- [Security Assurance #253](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47017137373) — success, including CodeQL Java/Kotlin and JavaScript/TypeScript, Trivy, DevSkim, OSV and OpenSSF Scorecard.

### Final APK-bound SBOM artifact

- Workflow: [APK-bound CycloneDX SBOM #? — run 47011602889](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47011602889)
- Artifact: `mindquest-v1-apk-bound-sbom`, ID `15674421606`
- Artifact archive SHA-256: `49185b7db75cce64f4db3985dd5d811c4d4018f1eb935e55c2ed50a52b5b7a6c`
- Internal CycloneDX BOM SHA-256: `038442014e81276393ea01802bbb32fa9c1c7666d45b14e012ce4b1b7ebbd2e1`
- CycloneDX version: 1.7; three components: `classes.dex`, `org.jetbrains.kotlin:kotlin-stdlib:2.4.21`, and `org.jetbrains:annotations:13.0`.
- Root application component: `com.mindquest.app@0.1.0`; APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`.
- Candidate workflow run: `46992361466`; candidate source commit: `83e2b390cd51fd5d3d684a650da966c6c04bfbd7`.
- Archive ZIP integrity and JSON parsing passed during independent inspection.

This SBOM is a hybrid inventory: binary DEX evidence reconciled with the exact candidate source commit's locked `releaseRuntimeClasspath`. It is not a claim that binary analysis alone recovers every original library boundary. The older SBOM report records an earlier artifact snapshot; this addendum records the latest post-merge artifact.

### Exported-component reconciliation

The reviewed source manifest declares one exported Activity, `.MainActivity`, with MAIN/LAUNCHER intent filter. The signed-release validation evidence also identifies one exported launcher component. This is the correct manifest inventory for the candidate. MobSF's summary reports zero exported components; the discrepancy is retained as a scanner/report inconsistency because its underlying cause is not established. Do not reinterpret this as zero exported components.

### Still outstanding

- Existing WebView JavaScript CodeQL alert: source controls and intentional use are documented; live alert state and final manual disposition are still not verified.
- GitHub Security UI alert inventory: Code Scanning and Dependabot queues/settings remain unverified through the available integration.
- MobSF exported-component summary: underlying reason for the scanner discrepancy remains unexplained.
- APKiD DEX YARA limitation: scanner coverage limitation, not a clean DEX verdict.
- External exact-hash reputation / sandbox analysis: no indexed search results were found for the candidate hash; this is not a clean verdict and no third-party sandbox upload has been performed.
- RuStore listing, upload, processing, moderation and publication remain outstanding.

Static analysis, source review, CI success and SBOM generation do not constitute malware-free certification or RuStore acceptance.
