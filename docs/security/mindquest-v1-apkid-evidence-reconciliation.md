# MindQuest V1 APKiD evidence reconciliation

**Status:** Reviewed; APKiD resource heuristic is assessed as a likely false positive. DEX YARA coverage remains incomplete and is not represented as a clean scan.

## Candidate identity

- Candidate workflow run: `47097984405`
- APKiD workflow run: `47105076690`
- APKiD artifact: `mindquest-v1-apkid-triage` (artifact ID `15717069416`)
- Candidate APK SHA-256: `edb1140b22141d2b92166faee81585578fd6880eb60f944b56226677f8d89d72`
- Scanner: APKiD 3.2.0
- Locked scanner dependencies: `apkid==3.2.0` and `yara-python-dex==1.1.0`, with wheel hashes recorded in `.github/requirements-apkid.txt`.

The APKiD job log independently confirms that it downloaded the signed-candidate artifact, verified the exact APK SHA-256, installed the hash-locked scanner dependencies, ran APKiD, and uploaded its output. The scan is therefore bound to the frozen V1 candidate.

## Finding 1 — `manipulator: Resources Confusion`

**Disposition: likely benign heuristic false positive; no evidence of malicious resource manipulation found in the examined candidate.**

The APK contains four distinct resource XML entries:

- `res/BW.xml`
- `res/Qr.xml`
- `res/aT.xml`
- `res/r2.xml`

Each of these four paths is also explicitly referenced in the compiled resource table (`resources.arsc`), the signing file `META-INF/MINDQUES.SF`, and the JAR manifest `META-INF/MANIFEST.MF`. That produces twelve explicit metadata path references for four unique XML resources, in addition to the normal ZIP entry names.

The APKiD 3.2.0 `andres` rule is identified in a public rule port as counting raw occurrences matching `res/[^/]+.xml` in the APK byte stream and triggering above ten. That counting approach can count repeated metadata references rather than unique resource files. The candidate's observed structure therefore provides a concrete benign explanation for the match.

The short resource filenames are consistent with Android resource path shortening during APK packaging. The application Gradle configuration has `isMinifyEnabled = false`; this APKiD result is not evidence that application bytecode was packed or protected by a third-party packer.

**Limit:** This is a strong evidence-based false-positive assessment, not proof that every possible resource-tampering technique is absent. The original APKiD result is retained unchanged.

## Finding 2 — `compiler: unknown`

**Disposition: scanner identification limitation; not a vulnerability or malware verdict.**

APKiD did not identify the DEX compiler. The Android build uses Android Gradle Plugin 9.5.0 and Kotlin Gradle Plugin 2.4.21. The APK contains a single DEX file with magic `dex\\n039\\0`. An unknown compiler label means APKiD did not match a compiler signature; it does not indicate that the DEX is malicious or malformed.

## Finding 3 — `yara_issue: dex file recognized by apkid but not yara module`

**Disposition: incomplete APKiD DEX YARA coverage; do not mark as clean.**

The scanner reported that the DEX file was recognized by APKiD's file-magic rule but not by its DEX YARA module. The exact DEX is 2,293,460 bytes, has DEX version 039, and SHA-256:

`88047a2fd57cde2ddbc27d8b8961145ccd70cbe3780351c825733979d944ee02`

The separate Android SDK Build Tools 35.0.0 `dexdump` workflow successfully verified the DEX checksum and parsed its header and bytecode. This is independent structural/parser validation; it does **not** replace the missing APKiD YARA result or establish malware-free status.

The APKiD message is also a known class of scanner limitation documented in upstream APKiD issue #338. No claim is made that this particular candidate shares the root cause of that older report.

## Scanner provenance note

The APKiD JSON output includes `rules_sha256` equal to `e3b0c442...`, the SHA-256 of an empty byte string. That value is not a meaningful fingerprint of the effective rule set. The dependency wheel hashes are pinned, but the artifact does not provide an independently useful effective-rule-bundle digest. This is recorded as a scanner-evidence provenance limitation, not as an APK finding.

## Overall APKiD conclusion

- The resource-confusion match is likely a benign raw-occurrence heuristic triggered by repeated resource path references.
- The compiler result is an identification limitation.
- DEX YARA coverage is incomplete and remains explicitly open as a scanner limitation.
- APKiD workflow execution and exact candidate identity verification succeeded.
- No APKiD result is treated as a malware verdict.

This reconciliation does not modify application source, the signed APK, its package identity, or its signing certificate.

## References

- APKiD upstream DEX YARA rule and `yara_undetected_dex` condition: https://github.com/rednaga/APKiD/blob/master/apkid/rules/dex/common.yara
- APKiD upstream issue documenting the same class of DEX/YARA-module warning: https://github.com/rednaga/APKiD/issues/338
- Public port identifying the APKiD 3.2.0 `apk/protectors.yara#andres` raw-resource-occurrence heuristic: https://git.sim1222.com/sim1222-mirror/Detect-It-Easy/commit/0eef3b6c087e2434324207efb7ef9404e8a0db02
- Android resource packaging and path-shortening background: https://chromium.googlesource.com/chromium/src/+/HEAD/build/android/docs/life_of_a_resource.md
