# DEAD ZONE — MOON KNIGHT (Android)

This is the original React/TypeScript game with Vite and Capacitor setup.

## Build APK without installing Android tools on your phone

1. Create/sign in to a GitHub account and create a new **public** repository (or private repository if your account supports Actions).
2. Upload the contents of this folder to the repository root (the `.github` folder must be included).
3. Open the repository's **Actions** tab and select **Build Android APK**.
4. Press **Run workflow** (or push to `main`) and wait for the workflow to finish.
5. Open the successful run, find **Artifacts**, and download `dead-zone-moon-knight-debug-apk`.
6. Extract the downloaded artifact ZIP. Install `app-debug.apk` on Android.

The workflow builds a debug APK. It is suitable for testing/installing, not Play Store release signing.
