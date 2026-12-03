# MindQuest V1 MobSF manifest evidence reconciliation

**Status:** Exact-candidate MobSF scan confirmed. Exported-activity count discrepancy is documented; the APK manifest declaration is authoritative for the declared component.

## Candidate identity and MobSF result

- Candidate workflow run: `47097984405`
- APK: `mindquest-v1-release.apk`
- Package: `com.mindquest.app`
- Version: `0.1.0` (versionCode 1)
- SHA-256: `edb1140b22141d2b92166faee81585578fd6880eb60f944b56226677f8d89d72`
- MobSF: v4.6.9
- Scan date: 3 December 2026
- Score: 100/100, LOW RISK, Grade A
- Findings: 0 High, 0 Medium, 0 Info, 2 Secure, 0 Hotspots
- Certificate: RSA 3072-bit; v3 signature present; certificate SHA-256 `09ef1ad5d768c0e9550dcbcc6c7e7435c9d1d947cebc2b1452ed83d285180e83`

The report's page 2 SHA-256 exactly matches the frozen candidate. This report is therefore candidate-specific static-analysis evidence.

## Exported activity discrepancy

MobSF page 2 reports:
- Activities: 1
- Exported Activities: 0

The repository's candidate-source manifest at `android/app/src/main/AndroidManifest.xml` declares the only activity as:

- `android:name=".MainActivity"`
- `android:exported="true"`
- Intent filter: `android.intent.action.MAIN` and `android.intent.category.LAUNCHER`

The independently inspected frozen candidate manifest was previously found to contain the same exported MAIN/LAUNCHER activity. Android's manifest declaration is explicit: this launcher activity is exported. The MobSF exported-activity count therefore conflicts with the manifest declaration and must not be used to claim that the APK has no exported activities.

**Disposition:** Treat this as a MobSF reporting/parser discrepancy, not as evidence that the component is absent or non-exported. The one exported activity is the app's intended launcher entry point. The manifest contains no other activities, services, receivers, or providers. The activity has no custom permission requirement recorded in the manifest.

The exported launcher is an expected Android entry point. This reconciliation does not assert that exported components are inherently harmless; its exposure is constrained by its declared launcher role and the absence of additional exported components in the examined manifest. The existing security controls and application-level review remain applicable.

## Other MobSF observations

- MobSF repeats the APKiD results already reconciled in `mindquest-v1-apkid-evidence-reconciliation.md`.
- MobSF reports zero malware permissions matched (0/25) and zero other common permissions matched (0/44).
- Domain checks for `linktr.ee` and `www.w3.org` returned `ok`.
- The report contains one Secure code-analysis finding for tapjacking protection.
- MobSF is static-analysis evidence; the report does not establish a complete dynamic behavioural verdict.

## Release disposition

- Exact candidate hash match: confirmed.
- MobSF 100/100 result: accepted as positive static-analysis evidence for this candidate.
- Exported activity count: discrepancy reconciled in favour of the explicit APK manifest declaration; retain the MobSF report's 0 count as a tool-output discrepancy, not as a factual manifest property.
- No application source, binary, package identity, permissions, or signing material is changed by this documentation.

## References

- Candidate manifest: `android/app/src/main/AndroidManifest.xml`
- Signed candidate workflow: https://github.com/ErTapanJatakia/MindQuest/actions/runs/47097984405
- Exact-candidate MobSF report supplied 3 December 2026.
- MobSF documentation: https://mobsf.github.io/docs/
