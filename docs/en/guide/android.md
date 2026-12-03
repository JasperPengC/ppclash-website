# Android Guide

PP Clash for Android includes Overview, Nodes, Subscriptions, Connections and More. Overview shows the current node, latency and live traffic; the connection button starts the system VPN.

The current v0.2.6 release provides ARM64 and x86_64 APKs with full Sub-Store support, encrypted WebDAV backups and routing-resource updates. Get an APK from [Android downloads](/en/download#download-android), or read the [release notes](/en/guide/changelog).

<figure class="pp-doc-showcase">
  <ThemeImage light="/images/android-light.webp?v=0.2.4" dark="/images/android-dark.webp?v=0.2.4" alt="PP Clash 0.2.4 Android overview and subscription management: connection controls, live traffic, usage, expiry and subscription actions, captured from the development preview with sample data" width="1840" height="1876" />
  <figcaption>v0.2.4 Android overview and subscription management. Development preview with sample data and illustrated device frames.</figcaption>
</figure>

## Requirements and test status

The runtime records below are retained in the v0.2.6 release notes but describe v0.2.5. No new device runtime validation records are published for this release.

| Device | Requirements and status |
| --- | --- |
| ARM64 phone | Android 7.0 or later, `arm64-v8a` APK; v0.2.5 was tested on an Android 13 phone |
| x86_64 device | Android 7.0 or later, `x86_64` APK; v0.2.5 was verified in an Android 15 emulator, no physical-device test |

Only 64-bit devices are supported. Most Android phones use `arm64-v8a`. The `.aab` release asset is for app distribution and cannot be installed directly like an APK.

For v0.2.5, portrait and landscape dialogs, light and dark themes, the real keyboard and rotation passed targeted ARM64 hardware checks. Update-state interaction checks used isolated sample data. Official APK dialogs, the real keyboard and an in-place upgrade were verified in the x86_64 emulator. Real HTTPS downloads, progress and SHA-256 verification were also checked.

Both verified environments use 4 KiB memory pages. Android 7.0 and 16 KiB page-size devices currently have build and static checks only, with no runtime verification.

## Install and connect

1. Get the APK for your device architecture from [Downloads](/en/download#download-android), [verify the download](/en/guide/install#verify-download) and its source, then allow this installation only if you trust the release. If Android requests permission, allow “Install unknown apps” only for the browser or file manager used to open the APK.
2. Open Subscriptions (订阅) in the bottom navigation and import your own subscription URL or local Clash / mihomo configuration file.
3. Open Nodes (节点) and select a proxy node.
4. Return to Overview (概览), choose Rule, Global or Direct, tap the connection button, and allow the system VPN request.
5. Confirm the Connected (已连接) status, then check your current node, uptime and upload/download rates.

Tap the connection button again to disconnect. Tap the current node's name on the overview to open the node selection page.

Android bundles routing databases, so the first import no longer needs to download them separately; the interface shows the current import stage. Importing a subscription URL still requires a network connection, and external resources referenced by your configuration may still need downloading.

::: info Prepare your configuration
PP Clash does not provide proxy nodes or subscription services. Import your own subscription or configuration before connecting.
:::

## Everyday controls

- **Latency** — tap the overview's latency ring or test button to measure the current node.
- **Subscriptions** — update, edit and switch subscriptions, and check usage and expiry. You can also update the active subscription from the overview.
- **Connections and traffic** — view active connections in Connections, and traffic history in More → Traffic statistics.
- **Network tools** — open routing rules, DNS configuration and logs from More.
- **Sub-Store** — manage sources and collections from More, filter and rename nodes, then preview, export or add results to the app. See [Sub-Store Collections](/en/guide/sub-store).
- **Encrypted backups** — configure your WebDAV server under Settings → Backup & Restore, browse history and preview before restoring. See [Backup & Restore](/en/guide/backup).
- **Routing resources** — manage and update the routing resources used by the app.
- **Appearance** — choose Light, Dark or System in Settings.

Android captures traffic through the system VPN service. The outbound mode still determines how traffic is routed. See [Takeover & Routing](/en/guide/routing). Core version management, override editing and WebRTC checks remain desktop tools. Sub-Store, WebDAV backups and routing-resource management are available on both platforms.

The optional automatic network diagnostics introduced in v0.2.6 are a desktop feature; Android does not display this switch. See [Privacy & Network Diagnostics](/en/guide/privacy) for network and local-data behavior.

Saved credentials are protected with Android Keystore. Background backup tasks have execution verification, but system-scheduled wakeup after process termination still needs testing. Make a manual backup and confirm upload before migrating.

## Upgrades and migration {#upgrade}

Open **Settings → App updates** (应用更新) to check for a release. The window shows full release notes, download progress, speed and verification status. Downloads and verification continue when it is collapsed. After verification, choose **Open installer** (打开安装器), then confirm in the system installer. You can retry if it fails to open. See [App Updates](/en/guide/update).

**Official release → later official release:** install the APK for your architecture with the same signature over the existing app to retain subscriptions and settings. If Android reports a signature conflict, check the original installation source before uninstalling and losing data.

An official v0.2.4 → v0.2.5 in-place upgrade was verified through the real app entry and system installer in the x86_64 emulator, retaining subscriptions and settings. This does not establish the same upgrade validation for v0.2.6. Create an [encrypted backup](/en/guide/backup) before updating.

For manual verification, download the APK and `SHA256SUMS` from the same release, calculate the APK's SHA-256 digest and compare it with the matching filename in the list. See [Download & Install](/en/guide/install#verify-download) for commands.

## Next steps

- [Subscriptions & Groups](/en/guide/subscription)
- [Network Policy & Checks](/en/guide/security)
- [Sub-Store Collections](/en/guide/sub-store)
- [Backup & Restore](/en/guide/backup)
