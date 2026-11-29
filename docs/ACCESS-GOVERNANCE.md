# MindQuest Access and Collaborator Governance

## Sensitive resources
Repository administration, branch protection, rulesets, Actions secrets, signing material, release artifacts, vulnerability reports, code scanning triage and RuStore account access are sensitive.

## Least privilege
Grant only minimum permission required. Review collaborators on role changes and at least quarterly. Avoid permanent administrator access where maintain/write access suffices.

## Current verified controls
- Repository is public and owner-controlled.
- Rulesets endpoint returned an empty list on 2026-11-29.
- Branch protection could not be read by this integration (HTTP 403); state is Unverified.
- Repository metadata reports `web_commit_signoff_required=false`.
- MFA state for owner/collaborators was not exposed to this review.

## Required review
Record collaborator, role, business need, grant date, reviewer and removal date. Verify MFA through GitHub account settings. Verify branch protection and required checks through repository Settings. Do not claim controls are enabled until directly read.

## Privilege escalation and continuity
Administrative changes, signing-key custody and release authority remain owner-controlled. Delegated authority must be explicit, time-bounded and recorded. No bus-factor or backup-maintainer claim is made without evidence.
