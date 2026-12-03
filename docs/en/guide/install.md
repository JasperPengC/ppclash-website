# Download & Install

Pick the desktop or Android installer that matches your operating system and CPU architecture. The list links to installers on [GitHub Releases](https://github.com/JasperPengC/pp-clash/releases). Use the check button to look for a newer release.

## Installer list

<ReleaseDownloads />

::: info Verification records
v0.2.6 provides platform installers. App launch, service and Android upgrade records in its release notes still describe v0.2.5; no new device runtime validation records are published for this release. See [Release Notes](/en/guide/changelog) for the earlier scope, which does not establish validation of the current packages.
:::

::: info Android release
Android supports 64-bit Android 7.0+ devices and includes Sub-Store and encrypted WebDAV backups. Most phones use the `arm64-v8a` APK; choose `x86_64` for devices with that architecture. See the [Android Guide](/en/guide/android).
:::

## macOS

macOS 13.5 or later is required. Open the `.dmg` and drag PP Clash into your Applications folder.

::: warning Blocked on first launch?
The current macOS build is signed locally and not notarized by Apple. Confirm that the file came from the project release repository and [verify its SHA-256](#verify-download) first. If you trust this release, you can choose **Open Anyway** for PP Clash in **System Settings → Privacy & Security**. Stop if the source is uncertain.
:::

## Windows

Quit PP Clash before updating. Run the `-setup.exe` installer for your CPU architecture and follow the wizard.

## Linux

Install the `.deb` or `.rpm` package, or run the `.AppImage`.

Linux requires WebKitGTK 4.1 and Ayatana AppIndicator; the AppImage still uses the GTK and WebKitGTK libraries provided by the system.

## Android

Select an APK from the Android group above: most phones use `arm64-v8a`, while x86_64 devices need the matching APK. Android 7.0+ and a 64-bit device are required. The `.aab` is for distribution and cannot be installed directly. Check the source and [SHA-256 digest](#verify-download) before deciding whether to install. Open the APK and follow Android’s installation prompts; connecting requires permission for the system VPN. Follow the [Android Guide](/en/guide/android) for details.

## Verify a download {#verify-download}

Download the installer and `SHA256SUMS` from the **same release**, calculate the installer's SHA-256 digest and compare it with the **matching filename** in the list. These examples use the v0.2.6 Android ARM64 APK; substitute the actual filename for other installers.

macOS:

```bash
shasum -a 256 "ppclash-android-arm64-v8a-v0.2.6.apk"
```

Linux:

```bash
sha256sum "ppclash-android-arm64-v8a-v0.2.6.apk"
```

Windows PowerShell:

```powershell
Get-FileHash "ppclash-android-arm64-v8a-v0.2.6.apk" -Algorithm SHA256
```

A matching digest shows agreement with that checksum list; it does not establish that the software is defect-free or replace source and signature verification. Decide whether to install only after the digests match. If they differ, download the file again from that release instead of installing a damaged file or one with an uncertain source.

## Next steps

Once installed, head to [Quick Start](/en/guide/quick-start). For later versions, follow [App Updates](/en/guide/update) to download and confirm installation.
