# OpenSSF OSPS Baseline Level 2 — MindQuest Internal Assessment

**Date:** 2026-11-29 | **Criteria:** v2026.08.28 | **Type:** Internal gap assessment, not formal attestation

Level 2 is tracked as an internal maturity target only. Proprietary licensing remains an explicit programme eligibility blocker. No Level 2 compliance claim is made.

| Higher-maturity area | Status | Evidence / action |
|---|---|---|
| Direct commits to primary branch prevented | Unverified | Rulesets API returned []; branch protection endpoint 403 |
| Required reviews and status checks | Unverified | Read actual repository Settings before attesting |
| Privileged MFA and least privilege | Unverified | Account-level security and collaborator roster unavailable |
| DCO contributor sign-off | Not enabled | Policy documented; repository metadata web_commit_signoff_required=false |
| Vulnerability response | Partial | SECURITY.md provides route; triage and response history need formal records |
| Dependency/SBOM evidence | Partial | Gradle inventory exists; full lockfile and APK-bound SBOM pending |
| Release provenance/integrity | Pending | Exact-main build, production signing and release attestations pending |
| Independent review | Pending | Internal review is not independent third-party assessment |
| Open-source licence | Unmet | Proprietary licence fails applicable OSPS licence controls |

Contributor identity, authority and rights must be recorded before accepting external contributions. Never infer enforcement from policy text. A documented control is not a deployed control.
