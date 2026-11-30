buildscript {
    repositories {
        google()
        // Prefer Google's Cloud Storage mirror to reduce transient Maven Central throttling.
        maven {
            url = uri("https://maven-central.storage-download.googleapis.com/maven2/")
        }
        mavenCentral()
    }
    configurations.classpath {
        // Lock the actual resolved plugin/buildscript graph, not requested versions
        // retained in Gradle verification metadata.
        resolutionStrategy.activateDependencyLocking()
    }
    dependencies {
        // Pin a patched KGP while using AGP's built-in Kotlin integration.
        classpath("org.jetbrains.kotlin:kotlin-gradle-plugin:2.4.21")

        // Security constraints for vulnerable AGP transitive dependencies.
        // These remain build-only; they are not application runtime dependencies.
        classpath("com.google.guava:guava:33.7.2-jre")
        classpath("org.apache.commons:commons-lang3:3.18.0")
        classpath("org.jdom:jdom2:2.0.6.1")
        classpath("org.bitbucket.b_c:jose4j:0.9.6")
        classpath("org.bouncycastle:bcpkix-jdk18on:1.87")
        classpath("org.bouncycastle:bcprov-jdk18on:1.86")
        classpath("org.bouncycastle:bcutil-jdk18on:1.86")
        classpath("org.apache.httpcomponents:httpclient:4.5.14")
    }
}

plugins {
    id("com.android.application") version "9.5.0" apply false
}
