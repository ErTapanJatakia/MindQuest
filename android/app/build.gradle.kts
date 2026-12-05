plugins {
    id("com.android.application")
}

dependencyLocking {
    lockAllConfigurations()
}

configurations.matching { it.name == "androidLintTool" }.configureEach {
    // Patch vulnerable AGP project-level tool dependencies as well as the
    // root buildscript graph; these remain build-time dependencies, not APK runtime.
    resolutionStrategy.force(
        "com.google.guava:guava:33.8.0-jre",
        "org.apache.commons:commons-lang3:3.22.0",
        "org.apache.httpcomponents:httpclient:4.5.14",
        "org.bouncycastle:bcpkix-jdk18on:1.87",
        "org.bouncycastle:bcprov-jdk18on:1.87",
        "org.bouncycastle:bcutil-jdk18on:1.87"
    )
}

android {
    namespace = "com.mindquest.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.mindquest.app"
        minSdk = 30
        targetSdk = 35
        versionCode = 2
        versionName = "1.1.0"
    }

    sourceSets {
        getByName("main") {
            // Bundle the web game directly from the canonical app/ source tree.
            assets.srcDir("../../app")
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}

dependencies {
    implementation("ru.rustore.sdk:review:10.5.2")
    implementation("ru.rustore.sdk:appupdate:10.5.2")
}

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}
