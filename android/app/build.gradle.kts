plugins {
    id("com.android.application")
}

dependencyLocking {
    lockAllConfigurations()
}

configurations.matching { it.name == "androidLintTool" }.configureEach {
    // Patch vulnerable AGP project-level tool dependencies as well as the
    // root buildscript graph; these are build-time dependencies, not APK runtime.
    resolutionStrategy.force(
        "com.google.guava:guava:33.7.2-jre",
        "org.apache.commons:commons-lang3:3.18.0",
        "org.apache.httpcomponents:httpclient:4.5.14",
        "org.bouncycastle:bcpkix-jdk18on:1.86",
        "org.bouncycastle:bcprov-jdk18on:1.86",
        "org.bouncycastle:bcutil-jdk18on:1.86"
    )
}

android {
    namespace = "com.mindquest.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.mindquest.app"
        minSdk = 23
        targetSdk = 35
        versionCode = 1
        versionName = "0.1.0"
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

kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}
