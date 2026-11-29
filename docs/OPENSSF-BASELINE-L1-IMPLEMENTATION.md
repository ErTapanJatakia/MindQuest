# OpenSSF OSPS Baseline Level 1 — MindQuest Internal Assessment

**Date:** 2026-11-29 | **Criteria:** v2026.08.28 | **Type:** Internal gap assessment, not formal attestation

## Summary
MindQuest has a public repository, security contact, version history, automated browser regression and source security workflows. The proprietary licence prevents formal eligibility at applicable licence controls. This register describes internal engineering evidence only.

## Status semantics
Met = direct evidence; Partial = some requirements remain; Unmet = evidence shows not satisfied; Pending = action remains; Unverified = privileged state not readable; N/A = reasoned non-applicability.

| Control area | Status | Evidence / gap |
|---|---|---|
| Public source and change history | Met | Public GitHub repository and commit history |
| Defect/security reporting | Met | SECURITY.md provides private contact and reporting guidance |
| Dependency inventory | Partial | Current-main Gradle inventory; full JS/Android licence inventory pending |
| Automated testing | Met | Web Validation covers content, gameplay, persistence, accessibility and offline behavior |
| Security analysis | Met (execution) | CodeQL, Semgrep, MobSFscan, DevSkim, Trivy, OSV, Scorecard workflows |
| Android source boundary checks | Met | Manifest and WebView static audits |
| Exact-main APK/runtime tests | Pending | Exact-main build and device checks outstanding |
| Source/release licence eligibility | Unmet | Proprietary All Rights Reserved licence |
| Branch protection and privileged controls | Unverified | Rulesets endpoint empty; branch protection endpoint inaccessible |
| DCO enforcement | Not enabled | Repository metadata says web_commit_signoff_required=false; final approval required |

## Evidence guardrails
A green job is not a clean scan. Review SARIF/annotations and exact SHA. The latest known Security Assurance run is 46172457948 on ba79f7e; success proves execution only.

## Reassessment
Reassess after material code, dependency, workflow, licence, access, signing or release changes. Record exact commit, date, criteria version and evidence.
