# MindQuest — Documentation Catalogue

**Reviewed:** 2026-11-29 | **Package:** `com.mindquest.app`

MindQuest is a proprietary, free-to-use, offline-first multilingual Android puzzle and trivia application. These repository documents are engineering and governance records; they are not embedded in the Android app.

## Product and user
- [README](README.md) — product overview, supported locales and engineering validation.
- [User guide](docs/USER-GUIDE.md) — gameplay, languages and settings.
- [Privacy Policy](PRIVACY-POLICY.md) and [Accessibility Statement](ACCESSIBILITY.md).
- [Android implementation](docs/ANDROID-IMPLEMENTATION.md), [device acceptance](docs/ANDROID-DEVICE-ACCEPTANCE.md), [RuStore submission requirements](docs/RUSTORE-SUBMISSION-REQUIREMENTS.md), [QA checklist](QA-CHECKLIST.md), [app test strategy](docs/APP-TEST-STRATEGY.md), [content/localization QA](docs/CONTENT-LOCALIZATION-QA.md), [accessibility review](docs/ACCESSIBILITY-REVIEW.md).

- [JestBox documentation portability map](docs/REFERENCE-DOCUMENTATION-PORTABILITY-MAP.md) — source-document families reviewed and MindQuest equivalents.

## Security and governance
- [Security Policy](SECURITY.md), [defect reporting](docs/DEFECT-REPORTING.md), [GitHub Security-page baseline](docs/SECURITY-PAGE-BASELINE.md).
- [Project governance](docs/PROJECT-GOVERNANCE.md), [access governance](docs/ACCESS-GOVERNANCE.md), [contributor authorization](docs/CONTRIBUTOR-AUTHORIZATION.md), [DCO policy](docs/DCO-POLICY.md).
- [Secrets policy](docs/SECRETS-AND-CREDENTIALS-POLICY.md), [threat model](docs/THREAT-MODEL.md), [security assurance case](docs/SECURITY-ASSURANCE-CASE.md), [security review](docs/SECURITY-REVIEW-2026-11-29.md).
- [VEX process](docs/VEX-PROCESS.md), [network and cryptography review](docs/NETWORK-CRYPTOGRAPHY-REVIEW.md), [external interfaces](docs/EXTERNAL-SOFTWARE-INTERFACES.md), [subproject security policy](docs/SUBPROJECT-SECURITY-POLICY.md).

## OpenSSF internal assessments
- [Eligibility](docs/OPENSSF-ELIGIBILITY-AND-APPLICABILITY.md); [full control register](docs/OPENSSF-CONTROL-REGISTER.md); [OSPS Baseline L1](docs/OPENSSF-BASELINE-L1-IMPLEMENTATION.md), [L2](docs/OPENSSF-BASELINE-L2-IMPLEMENTATION.md), [L3](docs/OPENSSF-BASELINE-L3-IMPLEMENTATION.md).
- [Best Practices Passing](docs/OPENSSF-BEST-PRACTICES-PASSING-IMPLEMENTATION.md), [Silver](docs/OPENSSF-BEST-PRACTICES-SILVER-IMPLEMENTATION.md), [Gold](docs/OPENSSF-BEST-PRACTICES-GOLD-IMPLEMENTATION.md), [Scorecard](docs/OPENSSF-SCORECARD.md).

## Supply chain, engineering and release
- [SCA/dependency policy](docs/SCA-AND-DEPENDENCY-POLICY.md), [SAST policy](docs/SAST-POLICY.md), [dependency licence register](docs/DEPENDENCY-LICENSE-REGISTER.md), [third-party notices](THIRD-PARTY-NOTICES.md).
- [Android SBOM](docs/ANDROID-RELEASE-SBOM.md), [signing](docs/ANDROID-RELEASE-SIGNING.md), [release policy](docs/RELEASE-POLICY.md), [release verification](docs/RELEASE-VERIFICATION.md).
- [Build and test](docs/BUILD-AND-TEST-INSTRUCTIONS.md), [coding standards](docs/CODING-STANDARDS.md), [repository QA](docs/REPOSITORY-QA-POLICY.md), [automation architecture](docs/REPOSITORY-AUTOMATION-ARCHITECTURE.md), [regression review](docs/REGRESSION-TEST-REVIEW.md), [documentation maintenance](docs/DOCUMENTATION-MAINTENANCE.md).

## Evidence discipline
A successful workflow proves execution for its exact commit, not zero findings, APK runtime correctness, device acceptance or release approval. Every status must be supported by direct evidence and identify pending/unverified states.

**Programme notice:** MindQuest remains proprietary under All Rights Reserved. OpenSSF material is used for internal control mapping and gap assessment only. It is not a formal OSPS Baseline attestation or Best Practices Badge award.
