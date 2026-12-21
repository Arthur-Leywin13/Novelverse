# Build Android APK

Novelverse uses Capacitor to package the existing React/Vite application as an Android app.

## Automated build (recommended)

1. Open the repository's **Actions** tab on GitHub.
2. Select **Build Android APK**.
3. If GitHub asks, enable Actions for this repository.
4. Select **Run workflow** and choose `rebuild/platform-foundation`.
5. Wait for the workflow to finish successfully.
6. Open the completed run and download the `novelverse-debug-apk` artifact.
7. Extract the ZIP. The installable test package is `app-debug.apk`.

A debug APK is intended for testing and can show Android's normal sideloading warning. It is not a signed production release.

## Build locally

Requirements: Node.js 22, Java 21, Android SDK, and Android SDK platform/build tools.

```bash
npm install
npm run android:sync
cd android
./gradlew assembleDebug
```

APK output:

`android/app/build/outputs/apk/debug/app-debug.apk`

## Before public distribution

- Test installation, login, navigation, and reader behavior on physical Android devices.
- Configure a production signing key outside the repository (GitHub Actions secrets or a secure local keystore).
- Build and verify a signed release APK/AAB.
- Complete the app's privacy policy, data safety disclosures, and content-rights checks.

Never commit signing keys, passwords, or service-account credentials.
