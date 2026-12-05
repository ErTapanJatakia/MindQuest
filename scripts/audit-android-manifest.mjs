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

// Android 11 / API 30 is the minimum supported OS because it contains the
// platform-level StrandHogg 2.0 fix. targetSdk alone cannot backport OS patches.
if (!minSdkMatch || Number(minSdkMatch[1]) < 30) {
  failures.push("Minimum SDK must remain API 30 or higher to exclude Android 6–10 from the supported device range");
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
const declaredPermissions = [...manifest.matchAll(/<uses-permission\s+android:name="([^"]+)"/gu)].map(match => match[1]);
if (declaredPermissions.length !== 1 || declaredPermissions[0] !== "android.permission.INTERNET") {
  failures.push("Only android.permission.INTERNET may be declared, for the native RuStore SDK integrations; all other permissions remain prohibited");
}
if (/<(service|receiver|provider)\b/u.test(manifest)) failures.push("Unexpected Android component requires explicit product/security review");
if (/<application\b[^>]*android:debuggable="true"/su.test(manifest)) failures.push("Debuggable application must not be enabled in the committed manifest");
if (/<application\b[^>]*android:usesCleartextTraffic="true"/su.test(manifest)) failures.push("Cleartext traffic must not be enabled");
if (failures.length) {
  for (const failure of failures) console.error("FAIL: " + failure);
  process.exitCode = 1;
} else {
  console.log("Android manifest audit passed: API 30+ minimum OS policy, target SDK policy, namespace/application structure, backup and cleartext protections, RTL and predictive-back flags, explicit launcher/configuration/keyboard behaviour, only INTERNET permission for native RuStore SDKs, no additional components, and no debuggable flag.");
}
