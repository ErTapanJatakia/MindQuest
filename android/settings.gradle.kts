pluginManagement {
    repositories {
        google()
        maven {
            url = uri("https://maven-central.storage-download.googleapis.com/maven2/")
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        // Resolve RuStore-owned SDK coordinates from RuStore first; do not send
        // these private-to-vendor coordinates through public Maven Central mirrors.
        maven {
            url = uri("https://nexus-external.rustore.ru/repository/maven-rustore-exposed")
        }
        google()
        maven {
            url = uri("https://maven-central.storage-download.googleapis.com/maven2/")
        }
        mavenCentral()
    }
}
rootProject.name = "MindQuest"
include(":app")
