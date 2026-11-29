buildscript {
    repositories {
        google()
        mavenCentral()
    }
    dependencies {
        // Pin a patched KGP while using AGP's built-in Kotlin integration.
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.4.21")
    }
}

plugins {
    id("com.android.application") version "9.5.0" apply false
}
