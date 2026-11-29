# MindQuest Project Governance

**Status:** Maintainer-governed proprietary project policy | **Review cadence:** Annual and after material changes

## Project scope
MindQuest is a free-to-use, offline-first multilingual puzzle and trivia Android application. Canonical app content is in `app/`; native Android wrapper in `android/`; automation in `.github/workflows/`.

## Decision authority
The repository owner controls product direction, licensing, contribution acceptance, release authorization, signing and distribution. Maintainers may review and prepare changes within delegated permissions. No contributor may independently authorize public release, store submission, licence change or signing-key operation.

## Change control
- Use focused changes and preserve auditable Git history.
- Prefer PRs for material changes.
- Require evidence appropriate to changed surfaces: content, browser runtime, Android source, dependency, security or release.
- Do not weaken or delete tests to obtain a passing result.
- Do not merge unresolved critical security/correctness findings without a documented owner-approved risk decision.
- Avoid unnecessary branches, PRs and workflows.

## Security-sensitive authority
Only the owner or explicitly authorized maintainer may change repository permissions, branch rules, DCO enforcement, signing configuration, release secrets, security settings or store distribution status.

## Proprietary rights
Public visibility does not grant a licence to reuse or redistribute source, content, question-bank compilation, assets or branding.

## Exceptions
Record control, reason, affected version, compensating control, approving owner, expiry/review date and evidence. An exception does not convert an unmet control into a met control.
