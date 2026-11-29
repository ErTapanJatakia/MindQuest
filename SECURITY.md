# MindQuest Security Policy

## Supported versions

Security fixes are applied to the current development line and, where practical, the latest published release. This is an early-stage project; no long-term support guarantee is made for older builds.

## Reporting a vulnerability

Please do not disclose suspected vulnerabilities in a public issue before coordinating a fix.

Report security concerns privately to **cyber.litigation.advisor@gmail.com** with:

- A concise description and potential impact;
- Affected version, device, Android version, and browser/WebView version;
- Reproduction steps or a proof of concept that does not access another person's data;
- Any suggested mitigation.

Do not include real user data, credentials, private keys, or information belonging to another person. The project does not promise a particular response or remediation deadline, but reports will be reviewed in good faith.

## Scope and security design

MindQuest is designed to be offline-first and self-contained. Its security objectives include:

- No account, backend, analytics SDK, advertising SDK, or gameplay network dependency;
- No unnecessary Android permissions;
- Bundled local content and assets;
- Restricted WebView navigation and file-origin capabilities;
- No release signing credentials or secrets committed to the repository;
- Local-only preferences and score records.

These are design objectives and source-level controls; they do not replace testing of the built release artifact or the Android runtime.

## Disclosure

Please allow reasonable time for investigation and remediation before public disclosure. Coordinated disclosure is preferred. Do not perform destructive testing, denial-of-service testing, social engineering, or testing against infrastructure you do not own or have permission to assess.


## Security assurance and repository controls

The project maintains a [Security-page control register](docs/SECURITY-PAGE-BASELINE.md), [threat model](docs/THREAT-MODEL.md), [security assurance case](docs/SECURITY-ASSURANCE-CASE.md), and [security review](docs/SECURITY-REVIEW-2026-11-29.md). Automated checks are documented in the repository's Security Assurance workflow. A successful workflow does not imply zero findings; scanner reports are reviewed separately.

Repository Security-tab settings such as private vulnerability reporting, Dependabot alerts, secret scanning, push protection, branch protection, and privileged MFA are recorded only when directly verified. Settings that could not be read are marked Unverified in the control register.

## OpenSSF assessment boundary

MindQuest remains proprietary. OpenSSF OSPS Baseline and Best Practices materials are used for internal control mapping and gap assessment only. MindQuest does not claim formal OSPS Baseline compliance or a Best Practices Badge award. See [programme eligibility](docs/OPENSSF-ELIGIBILITY-AND-APPLICABILITY.md).

## DCO status

DCO policy is documented, but DCO technical enforcement is not enabled. Repository metadata reports `web_commit_signoff_required=false`. Do not interpret this policy or the contributor guide as proof that commits are currently blocked without sign-off.
