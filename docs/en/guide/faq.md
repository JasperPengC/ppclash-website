# FAQ

## Does PP Clash provide nodes or subscriptions?

No. PP Clash does not provide proxy nodes or subscription services. Please prepare your own subscription link or configuration file.

## Where can I download Android?

Open the [Android downloads](/en/download#download-android); most phones use the `arm64-v8a` APK. Android 7.0+ and a 64-bit device are required. ARM64 has been tested on an Android 13 phone and x86_64 in an Android 15 emulator. Android 7.0 and 16 KiB page-size devices still need runtime testing. See the [Android Guide](/en/guide/android) for installation and VPN permission.

## What if Android subscription import keeps waiting?

Android bundles routing databases and shows the current import stage, so the first import no longer needs to download the bundled databases separately. If it still fails, check the subscription URL or local file, then use the on-screen message and logs to investigate network or configuration errors.

## macOS blocks the first launch

The current macOS build is signed locally and not yet notarized by Apple. Find PP Clash under "System Settings → Privacy & Security" and click "Open Anyway". See [Download & Install](/en/guide/install#macos).

## Linux reports missing dependencies?

Linux requires WebKitGTK 4.1 and Ayatana AppIndicator. The AppImage still uses the GTK and WebKitGTK libraries provided by the system.

## System proxy vs TUN?

On desktop, the system proxy takes over system-proxy traffic only and never UDP; TUN takes over all traffic (including WebRTC UDP). The two takeovers have independent switches: with TUN on, the app blocks turning on the system proxy until TUN is turned off. Android uses the system VPN service to capture traffic. See [Takeover & Routing](/en/guide/routing).

## Does a speed test switch me to the fastest node?

No. A stable exit beats the lowest latency: speed tests only report latency and never switch nodes, and a single site failing or a 403/429 does not trigger an IP change.

## Why do group names differ from the docs?

Group names, structure and order come entirely from your subscription. PP Clash hard-codes no names and never rewrites them by guessing their business meaning.

## How do I back up and restore data?

Desktop and Android both support encrypted WebDAV backups. Save the server settings and a separate backup passphrase, then back up immediately or decrypt and preview an entry in history before restoring. A restore replaces subscriptions, node selections, overrides and Sub-Store content while retaining the target device's connection and appearance settings. See [Backup & Restore](/en/guide/backup).

## Can I combine multiple subscriptions?

Yes. The built-in Sub-Store supports merging, filtering, renaming and script processing. Preview the result before adding it to the app or exporting. Row checkboxes appear after choosing **Batch actions** (批量操作). See [Sub-Store Collections](/en/guide/sub-store).

## Is the backup passphrase the server password?

No. The server password logs into WebDAV; the backup passphrase encrypts and restores data. Older backups need their original passphrase. Keep it safe separately.

## Does WebDAV sync all devices in real time?

No. It stores backup history. Another device must select a backup, decrypt and preview it, then confirm a restore.

## Does collapsing the update window stop the download?

While the app is running, downloads and verification continue after the window is collapsed. Reopen it from the desktop sidebar or version, or the Android page header or Settings. After verification, choose **Open installer** (打开安装器) and confirm installation in the system. See [App Updates](/en/guide/update).

## What if the update installer will not open?

Choose **Retry installation** (重试安装) to reopen the verified package. If it reports that the installer opened but no window appears, check system prompts, then choose **Open installer again** (再次打开安装器). Manually downloaded files still need [verification](/en/guide/install#verify-download).

## Is PP Clash free?

Yes — free, with features organized by scenario and no paid tiers.

## Which open-source components does it use?

The proxy core is [mihomo](https://github.com/MetaCubeX/mihomo), subscription processing uses Sub-Store, and the app is built with Tauri, Rust, React and TypeScript. See [About & Credits](/en/guide/about) for the main open-source components, third-party licenses and development resource support.
