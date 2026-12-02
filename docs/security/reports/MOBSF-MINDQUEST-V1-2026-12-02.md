# MobSF Android Static Analysis Report — MindQuest v1 candidate

**Assessment date:** 2026-12-02  
**Tool:** Mobile Security Framework (MobSF) v4.6.9  
**Assessment type:** Android static analysis  
**Application:** MindQuest 0.1.0  
**Package:** `com.mindquest.app`  
**Candidate APK SHA-256:** `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`  
**Source report:** Six-page MobSF PDF supplied by the project owner. This repository copy is a privacy-redacted textual archive; direct personal contact details and certificate street/postal attributes have been omitted.

## Executive result

| Measure | Result |
|---|---:|
| MobSF security score | **100/100** |
| Grade | **A** |
| Risk classification | **Low Risk** |
| High findings | 0 |
| Medium findings | 0 |
| Informational findings | 0 |
| Secure findings | 2 |
| Hotspots | 0 |

## APK and platform metadata

| Property | MobSF result |
|---|---|
| File name | `mindquest-v1-release.apk` |
| Package name | `com.mindquest.app` |
| Version name / code | `0.1.0` / `1` |
| Minimum SDK | 30 |
| Target SDK | 35 |
| Main activity | `com.mindquest.app.MainActivity` |
| APK size | 2.37 MB |
| Activities / services / receivers / providers | 1 / 0 / 0 / 0 |
| Exported activities / services / receivers / providers | 0 / 0 / 0 / 0 |

The APK SHA-256 reported by MobSF is identical to the release-candidate SHA-256 recorded by the GitHub signed-release workflow.

## Signing certificate

- Binary reported as signed.
- v1: false; v2: false; v3: true; v3.1: false; v3.2: false; v4: false.
- Signature algorithm: `rsassa_pkcs1v15`.
- Public-key algorithm: RSA, 3072-bit.
- Hash algorithm: SHA-256.
- Certificate SHA-256: `09ef1ad5d768c0e9550dcbcc6c7e7435c9d1d947cebc2b1452ed83d285180e83`.
- Subject common name: `MindQuest Android Release`.
- Certificate validity reported by MobSF: 2026-12-01 through 2054-04-18.

Personal certificate attributes are intentionally not reproduced in this public report.

## APKID analysis

MobSF/APKiD reported:

| File | Finding | Detail |
|---|---|---|
| APK | Manipulator Found | Resources Confusion |
| `classes.dex` | yara_issue | DEX file recognized by APKiD but not by its YARA module |
| `classes.dex` | Compiler | Unknown compiler identification |

**Disposition:** The Resources Confusion result is a heuristic requiring manual triage. The report does not establish that the APK is malicious or manipulated. The unknown compiler/YARA messages are tool-identification observations, not independently established vulnerabilities. Retain these items for review rather than dismissing them solely because the aggregate score is 100/100.

## Certificate and code analysis

- Certificate analysis: 0 high, 0 warning, 1 informational result.
- The informational result states that the application is signed with a code-signing certificate.
- Code analysis: 0 high, 0 warning, 0 informational, 1 secure, 0 suppressed.
- The secure result states that the app has capabilities to prevent tapjacking attacks (OWASP MASVS: MSTG-PLATFORM-9).

## Permissions and components

- Malware permissions: 0 of 25 matched.
- Other common permissions: 0 of 44 matched.
- MobSF reported zero exported activities, services, receivers and providers.
- The separate GitHub release-validation evidence records the launcher component policy as MAIN/LAUNCHER only. Reconcile the difference in component-count interpretation before treating either inventory as the sole source of truth.

## Domain checks

MobSF reported no domains under its OFAC-sanctioned-country section. The domain malware check listed:

| Domain | MobSF status |
|---|---|
| `www.w3.org` | ok |
| `linktr.ee` | ok |

These are results from the report's extracted-domain checks, not a guarantee about future domain reputation or network behaviour.

## Scan execution

All logged stages completed with status `OK`, including APK extraction, manifest parsing, permission checks, APKiD, tracker detection, JADX decompilation, DEX-to-Smali conversion, Android SBOM analysis, SAST, API analysis, behaviour analysis, JavaScript/hybrid analysis, string extraction and extracted-domain malware checks.

## Assessment limitations and follow-up

This is a static analysis report. It does not, by itself, demonstrate successful dynamic execution, runtime penetration testing, malware sandbox execution, independent certification or store acceptance.

Follow-up actions:
1. Manually triage APKiD's Resources Confusion heuristic and preserve the disposition.
2. Reconcile MobSF's exported-component count with the release workflow's merged-manifest evidence.
3. Reconcile the APK-bound SBOM against the exact APK SHA-256.
4. Complete separate malware reputation/sandbox checks against this exact APK hash.
5. Review current GitHub Code Scanning and Dependabot alert inventories.

## Evidence identity

- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`
- MobSF version: 4.6.9
- Report scan timestamp: 2026-12-02 23:19 (report local timestamp)
- Report length: 6 pages

---
*Privacy note: This archival copy omits direct email addresses and certificate street/postal details present in the owner-supplied PDF. Do not add those values to the public repository.*
