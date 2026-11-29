# OSPS Baseline v2026.08.28 — MindQuest Control Register

**Assessment date:** 2026-11-29  
**Use:** Internal gap assessment only; not a formal OpenSSF attestation  
**Licence:** Proprietary, All Rights Reserved

The official OSPS Baseline defines three maturity levels. Statuses below describe current evidence and do not override formal programme eligibility. The proprietary source and release-asset licence fails OSPS-LE-02.01 and OSPS-LE-02.02, both of which apply at Level 1, Level 2 and Level 3. Consequently MindQuest is not eligible to claim formal compliance at any level while retaining this licence.

**Status:** Met = evidence verified; Partial = some elements/evidence missing; Unmet = current state fails; Pending = release-conditional or action outstanding; Unverified = privileged setting not readable; N/A = reasoned non-applicability.

## Level 1

| Control | Requirement summary | Status | Evidence / gap |
|---|---|---|---|
| OSPS-AC-01.01 | MFA for sensitive repository resources | Unverified | Account-level MFA state unavailable |
| OSPS-AC-02.01 | Lowest/manual permissions for new collaborators | Unverified | Collaborator assignment settings not read |
| OSPS-AC-03.01 | Prevent direct commits to primary branch | Unmet | Scorecard Branch-Protection 0; rulesets API empty |
| OSPS-AC-03.02 | Protect primary branch from deletion | Unverified | Branch protection settings not readable |
| OSPS-BR-01.01 | Sanitize untrusted pipeline metadata | Partial | Scorecard Dangerous-Workflow 10; explicit input audit remains |
| OSPS-BR-01.03 | Isolate untrusted code from privileged CI assets | Partial | No dangerous pattern detected; workflow trust-boundary review still required |
| OSPS-BR-03.01 | Use encrypted channels for project channels | Met | GitHub repository and documented external links use HTTPS |
| OSPS-BR-03.02 | Authenticate official distribution channels | Pending | RuStore release channel not yet exercised; final artifact/signature validation pending |
| OSPS-BR-07.01 | Prevent unencrypted secrets in version control | Partial | Secrets policy and Trivy workflow exist; secret-scanning settings unverified |
| OSPS-DO-01.01 | User guide for basic functionality on release | Pending | User guide now documented; validate against final released UI |
| OSPS-DO-02.01 | Defect-reporting guide on release | Partial | GitHub Issues enabled; add explicit user defect-reporting route and response handling |
| OSPS-GV-02.01 | Public discussion mechanism | Met | Public GitHub Issues enabled |
| OSPS-GV-03.01 | Explain contribution process or reject public contributions | Met | CONTRIBUTING.md and proprietary authorization policy |
| OSPS-LE-02.01 | Source licence meets OSI/FSF definition | Unmet | Proprietary All Rights Reserved licence |
| OSPS-LE-02.02 | Released asset licence meets OSI/FSF definition | Unmet | Proprietary distribution licence |
| OSPS-LE-03.01 | Source licence in recognized repository location | Met | Root LICENSE file |
| OSPS-LE-03.02 | Release asset licence accompanies release | Pending | No official release yet; package licence notice must accompany future distribution |
| OSPS-QA-01.01 | Public source repository | Met | Public GitHub repository |
| OSPS-QA-01.02 | Public version history with author/time | Met | Git commit history |
| OSPS-QA-02.01 | Direct dependency list in supported package manager | Partial | Gradle inventory exists; complete direct dependency/lockfile evidence to reconcile |
| OSPS-QA-04.01 | Document codebases for multi-repository projects | N/A | Current project uses one repository |
| OSPS-QA-05.01 | No generated executable artifacts in VCS | Partial | Gradle wrapper JAR is present; official wrapper binary and checksum are reviewed |
| OSPS-QA-05.02 | No unreviewable binary artifacts in VCS | Partial | Gradle wrapper JAR is required; checksum verified, but exception/rationale should be retained |
| OSPS-VM-02.01 | Security contact in project documentation | Met | SECURITY.md publishes security contact |

## Level 2

| Control | Requirement summary | Status | Evidence / gap |
|---|---|---|---|
| OSPS-AC-04.01 | CI task defaults to least permission | Partial | Workflow permissions scoped; platform default setting not verified |
| OSPS-BR-02.01 | Unique release version identifier | Pending | Current candidate version 0.1.0; no official release |
| OSPS-BR-04.01 | Release notes include functional/security changes | Pending | No official release notes yet |
| OSPS-BR-05.01 | Standardized dependency tooling | Met | Gradle and Node package tooling; current Gradle inventory workflow |
| OSPS-BR-06.01 | Sign release or signed manifest with hashes | Pending | Production signing not performed |
| OSPS-DO-06.01 | Document dependency selection, acquisition and tracking | Met | SCA policy and dependency register framework |
| OSPS-DO-07.01 | Build instructions and prerequisites | Met | Build and Test Instructions document |
| OSPS-GV-01.01 | List members with sensitive-resource access | Partial | Owner authority documented; actual collaborator/access roster not verified |
| OSPS-GV-01.02 | Roles and responsibilities documented | Met | Project Governance and Access Governance |
| OSPS-GV-03.02 | Contributor guide with acceptable contribution requirements | Met | CONTRIBUTING.md |
| OSPS-LE-01.01 | Require legal authorization assertion on every commit | Unmet | DCO enforcement is not enabled; web_commit_signoff_required=false |
| OSPS-QA-03.01 | Status checks pass or are manually bypassed before primary-branch commit | Unmet | No rulesets returned; required-check enforcement not verified |
| OSPS-QA-06.01 | CI runs an automated test suite before accepting changes | Partial | PR validation runs tests; required merge enforcement unverified |
| OSPS-SA-01.01 | Design documentation covers system actions and actors | Met | Architecture and threat model |
| OSPS-SA-02.01 | Document external software interfaces | Met | External Software Interfaces |
| OSPS-SA-03.01 | Perform security assessment for release | Partial | Internal source/workflow assessment completed; release candidate assessment pending |
| OSPS-VM-01.01 | Coordinated disclosure policy with clear response timeframe | Partial | SECURITY.md describes disclosure but no approved response timeframe |
| OSPS-VM-03.01 | Private vulnerability reporting to security contacts | Partial | Private email route documented; GitHub private reporting setting unverified |
| OSPS-VM-04.01 | Publicly publish discovered vulnerability data | Pending | No public vulnerability disclosure/release process evidence yet |

## Level 3

| Control | Requirement summary | Status | Evidence / gap |
|---|---|---|---|
| OSPS-AC-04.02 | Assign only minimum permissions to each CI job | Met | Scorecard Token-Permissions 10; scoped workflow permissions |
| OSPS-BR-01.04 | Sanitize trusted collaborator input to CI | Partial | Workflow inputs are limited; complete manual-input review pending |
| OSPS-BR-02.02 | Associate every release asset with unique release/asset ID | Pending | No official release yet |
| OSPS-BR-07.02 | Secrets/credentials storage, access and rotation policy | Met | Secrets and Credentials Policy |
| OSPS-DO-03.01 | Instructions to verify release integrity/authenticity | Met | Release Verification document; exact release evidence pending |
| OSPS-DO-03.02 | Instructions to verify release author/process identity | Partial | Source SHA and workflow provenance recorded; signer/actor verification instructions need completion |
| OSPS-DO-04.01 | Define support scope/duration per release | Partial | Supported-version statement exists; duration needs explicit owner decision |
| OSPS-DO-05.01 | Define when versions stop receiving security updates | Partial | No long-term support statement exists; end-of-support policy needs explicit window |
| OSPS-GV-04.01 | Review collaborators before privilege escalation | Partial | Least-privilege policy exists; explicit pre-grant approval workflow needs to be operationalized |
| OSPS-QA-02.02 | Deliver compiled release assets with SBOM | Pending | Source SBOM and Gradle inventory exist; APK-bound SBOM pending |
| OSPS-QA-04.02 | Subprojects enforce equal/stricter security | N/A | Single repository; no separate subprojects |
| OSPS-QA-06.02 | Document when/how tests run | Met | Build/Test and QA policy |
| OSPS-QA-06.03 | Major changes add/update automated tests | Met | Repository QA and regression review policies |
| OSPS-QA-07.01 | Require non-author human approval before primary-branch merge | Unmet | No branch ruleset/required review evidence |
| OSPS-SA-03.02 | Threat model and attack-surface analysis | Met | Threat Model identifies actors, trust boundaries and threat scenarios |
| OSPS-VM-04.02 | VEX for non-impacting component vulnerabilities | Partial | VEX process documented; no release-specific VEX records |
| OSPS-VM-05.01 | Define SCA remediation thresholds | Partial | SCA policy exists; numeric severity/age thresholds need owner-approved policy |
| OSPS-VM-05.02 | Address SCA violations before release | Partial | Release policy requires review; formal threshold/exception mechanism pending |
| OSPS-VM-05.03 | Automatically evaluate and block dependency violations | Partial | OSV/Trivy workflows exist; OSV found no supported package sources; blocking policy not fully implemented |
| OSPS-VM-06.01 | Define SAST remediation thresholds | Partial | SAST policy exists; severity/age thresholds need approval |
| OSPS-VM-06.02 | Automatically evaluate and block SAST violations | Partial | Scanners run; findings do not uniformly block merges under verified branch rules |

## Evidence references
- Criteria v2026.08.28: https://baseline.openssf.org/versions/2026-08-28
- Security Assurance run 46172457948: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46172457948
- Gradle inventory run 46166390238: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46166390238

Reassess against the current official Baseline version before making any external claim. Internal Met statuses do not overcome the proprietary licence eligibility blocker.
