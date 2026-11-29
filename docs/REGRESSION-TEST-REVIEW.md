# MindQuest Regression Test Review Process

## Purpose
Maintain traceability between defects, fixes and regression coverage.

## Required method
1. Identify affected user journey, source module and platform.
2. Determine root cause and security/privacy/accessibility implications.
3. Add or update focused regression test.
4. Verify the test fails against defective behavior where practical.
5. Verify fix and broader suite.
6. Record exact commit and workflow evidence.

## Review areas
Content integrity, locale/region selection, question cycling, scoring, streaks, storage recovery, interruption/resume, fresh context, keyboard/focus, screen-reader announcements, responsive layouts, themes, offline behavior, WebView navigation, manifest and lifecycle.

## Three-failure rule
After three consecutive failures with same strategy, stop repeating it. Change approach or defer with technical rationale. Do not remove tests or relax assertions to force a pass.

## Record
Defect, root cause, test added, commit, workflow URL, result and residual risk.
