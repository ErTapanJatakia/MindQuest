# MindQuest V1 APKiD triage — 2026-12-03

## Scope and identity

- Repository: `ErTapanJatakia/MindQuest`
- Signed release artifact run: [46992361466](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46992361466)
- APK: `mindquest-v1-release.apk`
- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`
- APKiD version: `3.2.0`
- APKiD workflow run: [47004000486](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47004000486)
- Evidence artifact: `mindquest-v1-apkid-triage` (artifact ID `15670917910`)

The workflow verified the downloaded APK SHA-256 against the frozen candidate before scanning. No rebuild or re-signing occurred.

## Finding 1 — `manipulator: Resources Confusion`

**Disposition: explained false positive for this APK; no resource-manipulation evidence identified.**

APKiD 3.2.0's `andres` rule in [apkid/rules/apk/protectors.yara](https://github.com/rednaga/APKiD/blob/v3.2.0/apkid/rules/apk/protectors.yara) labels the match `Resources Confusion`. Its condition is:

- Match strings shaped like `res/<single-path-segment>.xml`.
- Trigger when the total number of matches (`#res`) is greater than 10.

Independent inspection of the exact signed APK found:

- 46 ZIP entries.
- Exactly 4 distinct `res/<name>.xml` entries: `res/BW.xml`, `res/Qr.xml`, `res/aT.xml`, and `res/r2.xml`.
- Each of those 4 path strings occurs in three package locations: `resources.arsc`, `META-INF/MANIFEST.MF`, and `META-INF/MINDQUES.SF`.
- This produces 12 raw string occurrences (4 distinct paths × 3 copies), exceeding the rule's count threshold despite there being only 4 distinct resource XML paths.
- The APK has no duplicate ZIP entry names; ZIP integrity checks passed.

The rule counts occurrences, not distinct resource paths. The observed match is therefore explained by repeated resource-path strings in the package's resource table and signing metadata. It is not evidence that resources were renamed, substituted, hidden, or otherwise manipulated.

## Finding 2 — DEX heuristic coverage

APKiD reported:

- `compiler: unknown (please file detection issue!)`
- `yara_issue: yara issue - dex file recognized by apkid but not yara module`

APKiD's [DEX common rule](https://github.com/rednaga/APKiD/blob/v3.2.0/apkid/rules/dex/common.yara) distinguishes a DEX file by magic bytes, then reports `yara_issue` when the YARA DEX module does not recognise its DEX header. This is a scanner/parser coverage limitation. It is not, by itself, evidence of malicious code or obfuscation.

**Disposition: unresolved scanner-coverage limitation.** APKiD did not provide a complete DEX rule assessment for this file. The compiler label is also non-attributive and should not be interpreted as a malware finding. The existing MobSF static assessment remains separate evidence and does not convert this APKiD result into a clean DEX scan.

## Structural corroboration

Previously recorded inspection of the same APK hash found:

- ZIP integrity passed.
- No duplicate ZIP entry names.
- No encrypted ZIP entries.
- No suspicious absolute or path-traversal entry names.
- One DEX file.
- Signed APK verification and zipalign succeeded in the release workflow.

These checks corroborate package structure but do not replace DEX semantic analysis or malware reputation/sandbox testing.

## Overall disposition

| Item | Disposition |
|---|---|
| APKiD Resources Confusion | Explained false positive for this APK |
| APKiD unknown compiler | Informational / non-attributive |
| APKiD DEX YARA issue | Scanner coverage limitation; unresolved |
| Malware reputation and sandbox testing | Still required |

This report is scoped to the exact APK SHA-256 above. It does not claim the APK is malware-free, does not replace dynamic analysis, and does not establish RuStore acceptance.
