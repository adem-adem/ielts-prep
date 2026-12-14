# Android APK Build Guide

This document explains how to build an Android APK from the IELTS PREP
web application using **Capacitor** and **GitHub Actions**.

> The APK build workflow is **manual-trigger only**. It does not run
> automatically. The web application must be complete and tested before
> an APK is generated.

---

## Prerequisites

### For GitHub Actions builds (recommended)

Nothing to install locally. Everything runs on GitHub's servers.

Requirements:
- A GitHub repository with this project pushed to `main`
- (Release builds only) An Android signing keystore + 4 secrets (below)

### For local builds (optional)

- **Node.js 18+**
- **Java 17** (JDK 17, e.g. from Adoptium)
- **Android Studio** (includes the Android SDK)
- Environment variables `JAVA_HOME` and `ANDROID_HOME` set

---

## Building via GitHub Actions

### 1. Debug APK (test build — no secrets needed)

1. Push this repository to GitHub.
2. Go to **Actions → Build Android APK → Run workflow**.
3. Choose `build_type: debug` and click **Run workflow**.
4. Wait ~5–10 minutes.
5. Download the APK from the **Artifacts** section:
   `ielts-prep-debug-apk` → `app-debug.apk`.
6. Transfer to an Android device and install (allow unknown sources).

**Debug APKs are signed with an auto-generated debug key.** They are fine
for testing but should **never** be published to Google Play.

### 2. Release APK (signed — requires secrets)

#### Generate a keystore (one-time)

On your local machine:

```bash
keytool -genkey -v \
  -keystore release.keystore \
  -alias ielts-prep \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000