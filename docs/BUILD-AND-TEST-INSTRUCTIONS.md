# MindQuest Build and Test Instructions

## Scope
These instructions describe cloud CI and the separately gated Android validation path. The project owner does not perform local-machine operations; use GitHub-hosted workflows and cloud repository operations.

## Validation paths
- **Web Validation:** content, static checks, browser runtime, gameplay, persistence, accessibility, responsive behavior, offline isolation and Android manifest/WebView source audits.
- **Security Assurance:** CodeQL, Semgrep, MobSFscan, DevSkim, Trivy, OSV-Scanner, Scorecard and source SBOM.
- **Android Release Validation:** manual `workflow_dispatch` only; requires `feature_scope_complete=true`; builds a debug candidate and inspects package identity, permissions and assets.

## Evidence
Record workflow URL, exact commit SHA, job conclusions, artifacts and scanner findings. Green CI does not mean production-ready or zero findings.

## Android dispatch limitation
The available GitHub integration can read runs/logs but does not expose a workflow-dispatch action. It cannot start the manual Android workflow. Do not modify triggers or create a bypass just to run it. Exact-main Android build remains an outstanding release gate until legitimately dispatched.

## Failure handling
Preserve tests. After three consecutive failures with the same strategy, stop repeating it and redesign or document justified deferral.
