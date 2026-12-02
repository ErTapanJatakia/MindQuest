# GitHub Security Page and Repository Security Controls — MindQuest

**Review date:** 2026-11-29

## Purpose
Map GitHub Security tab and repository-level controls required before RuStore distribution. A workflow or policy document does not prove the corresponding repository setting is enabled.

## Current evidence

| Control | Status | Evidence / note |
|---|---|---|
| Vulnerability reporting contact | Met | SECURITY.md publishes cyber.litigation.advisor@gmail.com |
| Security Assurance workflow | Met | CodeQL, Semgrep, MobSFscan, DevSkim, Trivy, OSV, Scorecard and source SBOM |
| Dependency inventory | Partial | Current-main Gradle inventory exists; complete JS and APK correlation pending |
| Mainline scanner run | Met (execution) | Run 46172457948 on ba79f7e completed successfully |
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


## Release-candidate static assessment update — 2026-12-02

| Evidence | Result | Scope / disposition |
|---|---|---|
| MobSF v4.6.9 Android static analysis | **100/100, Grade A, Low Risk** | Exact signed V1 candidate APK; SHA-256 recorded below |
| High / Medium / Info findings | 0 / 0 / 0 | MobSF summary page reports no findings in these severity buckets |
| Secure findings / hotspots | 2 / 0 | Includes tapjacking-prevention capability (MSTG-PLATFORM-9) |
| Malware permission matches | 0/25 | MobSF permission heuristic inventory |
| Other common permission matches | 0/44 | MobSF permission heuristic inventory |
| APKID | Manual triage pending | `Resources Confusion` heuristic; unknown DEX compiler/YARA messages are not confirmed vulnerabilities |
| Exported components | Reconciliation pending | MobSF reports zero exported components; compare with the release workflow's MAIN/LAUNCHER-only manifest evidence |

- Candidate APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`.
- Detailed privacy-redacted report archive: [MobSF MindQuest v1 assessment](security/reports/MOBSF-MINDQUEST-V1-2026-12-02.md).
- Assessment is static only; it does not establish dynamic testing, malware sandbox execution, independent certification or store acceptance.
- Remaining follow-up: APKiD heuristic triage, exported-component reconciliation, APK-bound SBOM reconciliation, separate exact-hash malware checks and current Security-tab alert review.
- The owner-supplied PDF contains personal contact/certificate attributes; the public archive intentionally excludes those values.

## Required Security-page review
1. Security → Overview: inspect code scanning, Dependabot and secret scanning alerts.
2. Security → Code security: record private vulnerability reporting, Dependabot alerts/security updates, secret scanning and push protection availability/state.
3. Security → Code scanning: review SARIF findings and triage state; workflow success alone is insufficient.
4. Settings → Branches / Rules: verify PR review requirements, required status checks, stale approval dismissal, conversation resolution and direct-push restrictions.
5. Settings → Collaborators and teams: verify least privilege and periodic access review.
6. Account security: verify MFA for privileged maintainers.

Record date, setting, observed value, reviewer and evidence reference. If not readable, use Unverified. Never publish secrets or private vulnerability details. Review quarterly and after material repository changes.
