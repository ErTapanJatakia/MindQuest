# Reference Documentation Portability Map

**Reference repository reviewed:** ErTapanJatakia/JestBox  
**Review date:** 2026-11-29  
**Target repository:** ErTapanJatakia/MindQuest  
**Purpose:** Record which documentation families were suitable to adapt and why product-specific content was not copied.

The MindQuest documents are rewritten for MindQuest's own architecture, product, licence, dependencies, release process and observed evidence. They are not assertions that the two applications have identical controls or behavior. No JestBox documentation links are embedded in the Android application.

## Security, governance and OpenSSF

| JestBox documentation family | MindQuest equivalent | Adaptation |
|---|---|---|
| OpenSSF eligibility and applicability | OPENSSF-ELIGIBILITY-AND-APPLICABILITY.md | Reassessed proprietary licensing and maturity eligibility for MindQuest |
| OSPS Baseline L1/L2/L3 | OPENSSF-BASELINE-L1/L2/L3-IMPLEMENTATION.md and OPENSSF-CONTROL-REGISTER.md | Mapped all 64 controls to MindQuest evidence and gaps |
| Best Practices Passing/Silver/Gold | OPENSSF-BEST-PRACTICES-* | Internal checklists; no formal BadgeApp claim |
| Scorecard and badge roadmap | OPENSSF-SCORECARD.md and SECURITY-BADGE-ROADMAP.md | Recorded actual MindQuest score and check-level findings |
| Project governance and access governance | PROJECT-GOVERNANCE.md and ACCESS-GOVERNANCE.md | Adapted to owner-led MindQuest permissions and approval boundaries |
| Contributor authorization and DCO | CONTRIBUTOR-AUTHORIZATION.md, DCO-POLICY.md, CONTRIBUTING.md | Proprietary rights terms retained; DCO enforcement explicitly not enabled pending owner approval |
| Secrets and credentials | SECRETS-AND-CREDENTIALS-POLICY.md | Adapted to Android signing, GitHub and store credentials |
| Security policy and security review | SECURITY.md, SECURITY-PAGE-BASELINE.md, SECURITY-REVIEW-2026-11-29.md | Uses MindQuest contact, actual scanner evidence and verified/unverified settings |
| Threat model and assurance case | THREAT-MODEL.md and SECURITY-ASSURANCE-CASE.md | Rebuilt for offline WebView game and Android trust boundaries |
| SCA/SAST, VEX and SBOM | SCA-AND-DEPENDENCY-POLICY.md, SAST-POLICY.md, VEX-PROCESS.md, ANDROID-RELEASE-SBOM.md | Rebased on Gradle 8.14.8 / AGP 8.11.1 / Kotlin 2.2.21 and current workflow evidence |

## Engineering, QA and release

| JestBox documentation family | MindQuest equivalent | Adaptation |
|---|---|---|
| Build/test instructions and coding standards | BUILD-AND-TEST-INSTRUCTIONS.md and CODING-STANDARDS.md | Node/browser + Kotlin Android build model; cloud-only validation |
| Repository QA and automation architecture | REPOSITORY-QA-POLICY.md and REPOSITORY-AUTOMATION-ARCHITECTURE.md | Mapped to actual MindQuest GitHub workflows |
| Regression test review | REGRESSION-TEST-REVIEW.md | Covers gameplay, storage, locale, accessibility and WebView regressions |
| Android implementation and platform validation | ANDROID-IMPLEMENTATION.md and ANDROID-platform-validation.md | Rewritten for MindQuest Kotlin/WebView shell, package identity and API boundaries |
| Accessibility and user guide | ACCESSIBILITY-REVIEW.md, ACCESSIBILITY.md and USER-GUIDE.md | Adapted to MindQuest's five locales, ten themes and puzzle/trivia interaction |
| Release policy, signing and verification | RELEASE-POLICY.md, ANDROID-RELEASE-SIGNING.md and RELEASE-VERIFICATION.md | Rewritten for RuStore-first distribution and separate owner approvals |
| Third-party notices and dependency licences | THIRD-PARTY-NOTICES.md and DEPENDENCY-LICENSE-REGISTER.md | Inventory remains pending package-level licence review |

## MindQuest-specific additions
The following documents are tailored to MindQuest rather than copied from a JestBox analogue:
- RUSTORE-SUBMISSION-REQUIREMENTS.md — current official RuStore metadata, media, signature and device requirements.
- APP-TEST-STRATEGY.md and QA-CHECKLIST.md — complete MindQuest test matrix.
- CONTENT-LOCALIZATION-QA.md — five regions, five locales and 1,250 localized question records.
- DEFECT-REPORTING.md — MindQuest public issue workflow.
- SUBPROJECT-SECURITY-POLICY.md — current single-repository applicability.

## Deliberately not copied
JestBox-specific joke-bank structures, joke categories/counts, Urdu-specific content requirements, UI flows, app package identity, product artwork, store screenshots and Android implementation details are not transferable. MindQuest's content, locale matrix, package ID, source layout, privacy model and native wrapper are independently documented.

## Security-page access boundary
The GitHub Security tab is not a Markdown document. Repository settings and alert endpoints that were not exposed by the connected GitHub integration are marked Unverified in SECURITY-PAGE-BASELINE.md. No setting is inferred from JestBox or copied as if it were enabled on MindQuest.
