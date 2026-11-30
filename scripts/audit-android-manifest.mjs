import { readFile } from "node:fs/promises";

const manifest = await readFile("android/app/src/main/AndroidManifest.xml", "utf8");
const failures = [];
const gradleBuild = await readFile("android/app/build.gradle.kts", "utf8");
const minSdkMatch = gradleBuild.match(/^\s*minSdk\s*=\s*(\d+)/mu);
const targetSdkMatch = gradleBuild.match(/^\s*targetSdk\s*=\s*(\d+)/mu);
const wrapperProperties = await readFile("android/gradle/wrapper/gradle-wrapper.properties", "utf8");
const unixWrapper = await readFile("android/gradlew", "utf8");
const windowsWrapper = await readFile("android/gradlew.bat", "utf8");
const distributionUrl = wrapperProperties.match(/^distributionUrl=(.+)$/mu)?.[1] ?? "";
const distributionChecksum = wrapperProperties.match(/^distributionSha256Sum=([a-f0-9]{64})$/mu)?.[1];
const wrapperVersion = distributionUrl.match(/gradle-([0-9]+\.[0-9]+(?:\.[0-9]+)?)-bin\.zip/u)?.[1];
if (!wrapperVersion) failures.push("Gradle Wrapper must use an explicit versioned binary distribution URL");
if (!distributionChecksum) failures.push("Gradle Wrapper must pin the official distribution SHA-256 checksum");
if (!/^DEFAULT_JVM_OPTS=.*-Dfile\.encoding=UTF-8/mu.test(unixWrapper)) failures.push("Unix Gradle Wrapper must retain the official UTF-8 JVM default");
if (!/^set DEFAULT_JVM_OPTS=[^\r\n]*-Dfile\.encoding=UTF-8[^\r\n]*\r?$/mu.test(windowsWrapper)) failures.push("Windows Gradle Wrapper must retain the official UTF-8 JVM default");
const expectedDistributionChecksums = {
  "8.14.8": "94da89692fc3ca6d2d0ce6bb48548762ea0f1897ba444286f5c7f3759c7af651",
  "9.6.0": "bbaeb2fef8710818cf0e261201dab964c572f92b942812df0c3620d62a529a01"
};
if (!wrapperVersion || distributionChecksum !== expectedDistributionChecksums[wrapperVersion]) {
  failures.push("Gradle Wrapper distribution version/checksum must match an explicitly approved official release");
}

// MindQuest deliberately retains API 23 for audience/device compatibility.
// targetSdk controls modern platform behaviour; it does NOT patch vulnerable
// Android OS releases. StrandHogg 2.0's OS-level fix requires Android 11 / API 30+.
if (!minSdkMatch || Number(minSdkMatch[1]) !== 23) {
  failures.push("Minimum SDK policy changed: API 23 is the approved compatibility floor and any change requires an explicit product/security review");
}
if (!targetSdkMatch || Number(targetSdkMatch[1]) < 29) {
  failures.push("Android target SDK must remain at API 29 or higher for modern task-management behaviour; this is not an OS-level StrandHogg 2.0 mitigation");
}
const applicationMatches = [...manifest.matchAll(/<application\b([^>]*)>([\s\S]*?)<\/application>/gu)];
if (applicationMatches.length !== 1) failures.push("Manifest must contain exactly one application element");
if (!/<manifest\b[^>]*xmlns:android="http:\/\/schemas\.android\.com\/apk\/res\/android"/su.test(manifest)) failures.push("Android XML namespace is missing");
if (!/<application\b[^>]*android:allowBackup="false"/su.test(manifest)) failures.push("Android backup must remain disabled");
if (!/<application\b[^>]*android:usesCleartextTraffic="false"/su.test(manifest)) failures.push("Cleartext traffic must remain disabled");
if (!/<application\b[^>]*android:supportsRtl="true"/su.test(manifest)) failures.push("RTL support must remain enabled");
if (!/<application\b[^>]*android:enableOnBackInvokedCallback="true"/su.test(manifest)) failures.push("Predictive back callback support must remain enabled");
if (!/<application\b[^>]*android:label="MindQuest"/su.test(manifest)) failures.push("Application label must remain MindQuest");
const activities = [...manifest.matchAll(/<activity\b([^>]*)>([\s\S]*?)<\/activity>/gu)];
if (activities.length !== 1) failures.push("Exactly one declared activity is expected");
if (activities.length === 1) {
  const [_, attributes, body] = activities[0];
  if (!/android:exported="true"/u.test(attributes)) failures.push("Launcher activity must declare exported=true");
  if (!/android:name="\.MainActivity"/u.test(attributes)) failures.push("Unexpected launcher activity declaration");
  if (!/android:screenOrientation="sensor"/u.test(attributes)) failures.push("Launcher activity must support sensor-driven portrait and landscape orientation");
  if (!/android:configChanges="orientation\|screenSize\|keyboardHidden"/u.test(attributes)) failures.push("Expected configuration-change handling is missing");
  if (!/android:windowSoftInputMode="adjustResize"/u.test(attributes)) failures.push("Soft keyboard must resize the application viewport");
  if (!/<action android:name="android\.intent\.action\.MAIN"\s*\/>/u.test(body) ||
      !/<category android:name="android\.intent\.category\.LAUNCHER"\s*\/>/u.test(body)) {
    failures.push("Main launcher intent filter is missing");
  }
  if (/android:permission=/u.test(attributes)) failures.push("Launcher activity must not gain an unreviewed permission gate");
}
if (/<uses-permission\b/u.test(manifest)) failures.push("Manifest permissions require explicit product/security review");
if (/<(service|receiver|provider)\b/u.test(manifest)) failures.push("Unexpected Android component requires explicit product/security review");
if (/<application\b[^>]*android:debuggable="true"/su.test(manifest)) failures.push("Debuggable application must not be enabled in the committed manifest");
if (/<application\b[^>]*android:usesCleartextTraffic="true"/su.test(manifest)) failures.push("Cleartext traffic must not be enabled");
if (failures.length) {
  for (const failure of failures) console.error("FAIL: " + failure);
  process.exitCode = 1;
} else {
  console.log("Android manifest audit passed: API 23 compatibility floor, target SDK policy (not an OS-level StrandHogg mitigation), namespace/application structure, backup and cleartext protections, RTL and predictive-back flags, explicit launcher/configuration/keyboard behaviour, no permissions or additional components, and no debuggable flag.");
  console.warn("SECURITY NOTE: Android 6–10 devices remain below the Android 11/API 30 OS-level StrandHogg 2.0 fix. targetSdk 35 does not remove that legacy-device exposure; see docs/security/ANDROID-PLATFORM-RISK.md.");
}
