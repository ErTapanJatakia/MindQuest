# MindQuest Android Release Verification

## Scope
Applies to one exact MindQuest Android APK. It does not authorize distribution or store submission.

## Artifact identity
Confirm package `com.mindquest.app`, expected versionCode/versionName, minSdk 23, targetSdk 35, only intended exported launcher Activity, no unnecessary permissions and all required bundled assets.

## Release author and process identity
Verify that the source commit is reachable from the reviewed primary-branch history and that its pull request and required checks have the expected review record. Inspect the GitHub Actions workflow run, triggering actor, event, workflow file revision and checked-out commit. Verify that the signer certificate fingerprint matches the owner-authorized production release key recorded before the build. Retain the source SHA, workflow run URL, actor, signer fingerprint and owner approval together. Do not treat a workflow actor or commit author field alone as proof of release authorization.

## Signing evidence
For production candidate, inspect signer certificate and verify APK signature. Record certificate fingerprint and APK SHA-256. Debug signing is not production evidence.

## Security correlation
Correlate APK digest, source SHA, Gradle inventory, APK-bound SBOM, scanner results, VEX dispositions and manual QA. A source SBOM is not a substitute for an APK-bound SBOM.

## Failure handling
Stop release on unexpected identity, permissions, exported components, network capability, signature, missing assets, unresolved critical findings or failed acceptance tests. Preserve logs/artifact; fix source and rebuild rather than editing APK.

## Release boundary
RuStore upload, production signing and publication require explicit owner approval.
