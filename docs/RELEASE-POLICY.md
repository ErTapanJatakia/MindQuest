# MindQuest Release Policy

## Release channels
MindQuest's intended first distribution channel is RuStore. GitHub may support source and release evidence. A build artifact does not itself authorize distribution.

## Build and signing
- Complete feature implementation and documentation before Android release validation.
- Android validation is manually gated by `feature_scope_complete`.
- Debug APKs are not production release artifacts.
- Production signing keys remain outside the repository.
- Bind every candidate to an exact source commit and SHA-256 digest.

## Approval gates
1. Complete agreed feature scope and code review.
2. Complete web/content/security validation.
3. Complete exact-main Android build and package inspection.
4. Complete emulator and physical-device acceptance, including accessibility/offline checks.
5. Review SBOM, dependency licences, scanner findings and disclosures.
6. Obtain explicit owner approval for production signing.
7. Obtain explicit owner approval for RuStore upload/submission.
8. Verify uploaded artifact and store listing before publication.

## Evidence
Retain source SHA, workflow runs, toolchain, APK digest, package identity, signing certificate fingerprint, SBOM, scan reports, QA results, store disclosures and approvals.

## Rollback
Pause distribution on material defect/security issue, assess affected versions, prepare corrected candidate, document incident and coordinate store update or withdrawal.
