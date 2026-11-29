# MindQuest Repository Quality Assurance Policy

## Purpose
Define minimum validation evidence for source and release changes.

## Validation model
1. Static source and content checks.
2. Browser functional and regression tests.
3. Accessibility and responsive regression.
4. Offline/network isolation tests.
5. Android manifest and WebView source audits.
6. Security scanners and dependency analysis.
7. Exact-main Android package validation.
8. Emulator and physical-device acceptance.

## Pull request acceptance
Changes must include relevant tests, documentation updates, security/privacy/accessibility impact and review of workflow output. Scanner findings require a recorded disposition, not merely a green job.

## Major changes
Require threat-model review, regression coverage, dependency impact assessment and release-readiness update.

## Failure policy
Do not weaken/delete tests to pass. After three consecutive failures with the same strategy, change approach or defer with documented rationale.

## Evidence
Record commit SHA, workflow/run, date, scope, result, known gaps and owner decision.
