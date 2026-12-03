---
title: Download
---

# Download PP Clash

Choose the installer for your operating system and CPU architecture. Downloads are hosted on GitHub Releases.

<ReleaseDownloads />

<div class="pp-cta-row">
<a class="VPButton medium brand" href="https://github.com/JasperPengC/pp-clash/releases" target="_blank" rel="noopener">All versions (GitHub Releases)</a>
<a class="VPButton medium alt" href="guide/quick-start.html">Quick start guide</a>
</div>

::: info Prepare your configuration
PP Clash provides no nodes or subscriptions. Use configurations you are authorized to use and follow applicable laws and network-access requirements. See [Project scope](/en/guide/about#usage).
:::

::: info Verification records
v0.2.6 provides platform installers. App launch, service and Android upgrade records in its release notes still describe v0.2.5; no new device runtime validation records are published for this release. See [Release Notes](/en/guide/changelog) for the earlier scope, which does not establish validation of the current packages.
:::

::: info Android release
Android supports 64-bit Android 7.0+ devices and includes Sub-Store and encrypted WebDAV backups. Most phones use the `arm64-v8a` APK; choose `x86_64` for devices with that architecture. See the [Android Guide](/en/guide/android).
:::

Get the installer and `SHA256SUMS` from the same release; see [Verify a download](/en/guide/install#verify-download). Read the [v0.2.6 release notes](/en/guide/changelog). If PP Clash is already installed, follow [App Updates](/en/guide/update) to read release notes, download and confirm installation.

## First launch on macOS

macOS 13.5 or later is required. The current build is signed locally and not yet notarized by Apple. Check the release repository and [verify the download](/en/guide/install#verify-download) first. If you trust the release and the system blocks the first launch, you can choose to:

1. Open "System Settings → Privacy & Security";
2. Find PP Clash in the security notice and click "Open Anyway".

## Linux dependencies

Linux requires WebKitGTK 4.1 and Ayatana AppIndicator. The AppImage still uses the GTK and WebKitGTK libraries provided by the system.

## Next steps

After installing, follow [Quick Start](/en/guide/quick-start) to import a subscription, pick a node and enable takeover.
