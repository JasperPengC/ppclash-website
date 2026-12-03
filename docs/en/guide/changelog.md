# Release Notes

This page covers changes that affect use and upgrades. The [download page](/en/download) reads installers from the latest stable GitHub release.

## v0.2.6 · Diagnostic choices and source delivery

Released December 2, 2026. [Read the full GitHub release notes](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.6).

### Network diagnostics and privacy

Before the first optional desktop network diagnostic, the app explains third-party requests and the information involved. Automatic diagnostics are off by default. Choose manual or automatic checks, and turn automatic checks off in Settings at any time. Exit-IP and IP metadata queries now use HTTPS; missing network-type or risk information appears as **Unknown**. See [Privacy & Network Diagnostics](/en/guide/privacy). Android Overview does not offer this automatic diagnostic switch.

### Source, licenses and feedback

Installers include third-party licenses and notices. The release provides corresponding source, a source manifest and licenses as three separate assets, all covered by `SHA256SUMS`. GitHub's automatic repository snapshots do not replace the corresponding-source archive. See [About & Open Source](/en/guide/about#source-materials) for downloads and rebuilding.

The README adds project policy, privacy, contribution and security-reporting links, and removes the development resource support list. The project provides a client and does not operate, sell, distribute or recommend proxy nodes or subscriptions.

### Verification records

v0.2.6 provides platform installers and source/license materials. The release notes' app launch, service and Android upgrade records still describe **v0.2.5**. No new v0.2.6 device runtime validation records were found; the earlier results do not establish validation of this release. Their original scope is preserved below.

## v0.2.5 · App updates and mobile dialogs

Released December 1, 2026. [Read the full GitHub release notes](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.5).

### App updates

The update window shows full release notes, download progress, speed and verification status. Downloads and verification continue when it is collapsed. After verification, open the installer and confirm installation. Failed downloads can be retried, and a verified package can be reopened if the installer fails to launch. Desktop packages match the machine's processor architecture. See [App Updates](/en/guide/update).

### Mobile dialogs

Dialogs use consistent centering within the visible area, safe margins and content scrolling. Actions remain reachable in landscape, after rotation and with the software keyboard open. At the time, the source README also added open-source project details and development resource credits; the latter were removed in v0.2.6. See [About & Open Source](/en/guide/about) for current technical sources and licenses.

### Verification for this release

- Official macOS Intel and Linux x64 packages passed app launch checks. Windows x64 and both Linux architectures passed bundled Node.js/Sub-Store service checks; Linux ARM64 used QEMU.
- Full Windows UI validation and target-device testing on Apple silicon and Windows ARM64 remain pending. Linux ARM64 has no physical-device test.
- Portrait and landscape dialogs, light and dark themes, the real keyboard and rotation passed targeted Android ARM64 hardware checks. Update-state interaction checks used isolated sample data.
- An official Android v0.2.4 → v0.2.5 upgrade passed through the real app entry and system installer in the x86_64 emulator, retaining subscriptions and settings. Official APK dialogs and the real keyboard also passed checks.
- Real HTTPS downloads, progress and SHA-256 verification passed checks, as did rejection of incorrect checksums, downgrades and external paths.
- Android 7.0 and 16 KiB page-size devices still have build and static checks only. System-scheduled backup wakeup after process termination remains unverified.

## v0.2.4 · Collections and encrypted backups

Released November 27, 2026. [Read the full GitHub release notes](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.4).

### Full Sub-Store service

Desktop and Android can combine sources, filter and rename nodes, run processors, then preview, export or add the result to the app. Failures identify the affected step and reason. Row checkboxes appear only after choosing Batch actions. See [Sub-Store Collections](/en/guide/sub-store).

### Encrypted WebDAV backups

Back up subscriptions, node selections, overrides and Sub-Store data to your WebDAV server, with history, daily or weekly schedules and a preview before restore. The server password and backup passphrase are separate. Older backups require their original passphrase; this does not provide live sync. See [Backup & Restore](/en/guide/backup).

### Android and desktop fixes

- Android gains the full Sub-Store runtime, Keystore credential storage, routing-resource updates and background backup tasks.
- Fixes for listeners and stale requests during Android VPN stop and reconnect; updates to navigation-bar insets, keyboard dialogs and the small-screen overview.
- Fixes reopening the macOS window after closing it.
- Consistent forms, buttons and spacing, with password fields for backup credentials and passphrases.

### Install and upgrade

- Requires macOS 13.5+. Packages remain locally signed and are not notarized by Apple.
- An official Android v0.2.3 → v0.2.4 in-place upgrade has been verified in the x86_64 emulator, retaining subscriptions and backup settings. Update with the matching architecture and signature.
- macOS Intel, Windows x64 and Android ARM64 have hardware business-flow testing. Linux x64 is runtime-verified, Linux ARM64 is verified in QEMU, and Android x86_64 in an Android 15 emulator. Apple silicon and Windows ARM64 still need target-device testing; Linux ARM64 has no physical-device test.
- The final Android small-screen changes have not been rerun on ARM64 hardware. Android 7.0 and 16 KiB page-size devices have build and static checks only; waking background backups after process termination still needs testing.

## v0.2.3 · Android release

Released November 20, 2026. [Read the full GitHub release notes](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.3).

### Now on your phone

- Android ARM64 and x86_64 APKs are available for 64-bit Android 7.0+ devices.
- Manage subscriptions, switch nodes and connect through the system VPN. The overview shows your current node, latency and live traffic.
- Routing databases are bundled, fixing the wait for database downloads on first import. Imports now display the current stage.

Most phones use the ARM64 APK. ARM64 has been tested on an Android 13 phone; x86_64 hardware testing is pending. Follow the [Android Guide](/en/guide/android) to install.

### Consistent subscription controls

Desktop and Android subscription cards share an information hierarchy and bottom actions, with revised usage, expiry, update, edit and switch controls, plus deletion confirmation.

### Override merging fixed

Existing entries are preserved, new entries are appended and conflicts use the override's values. New rules go before the first `MATCH` / `FINAL`; rules with matching conditions are replaced by the override. See [Overrides](/en/guide/override) for full behavior and examples.

### Before upgrading

- **Android installers:** use `.apk`; `.aab` is a distribution artifact and cannot be installed directly. The first connection needs system VPN permission.
- **Hardware testing:** macOS Intel, Windows x64 and Android ARM64 have been verified; other published architectures still need hardware testing.
- **Desktop installation:** macOS packages remain locally signed and are not notarized by Apple. Linux needs WebKitGTK 4.1 and Ayatana AppIndicator.
- **File verification:** releases include `SHA256SUMS`. See [Verify a download](/en/guide/install#verify-download).

## Next steps

- [Download the latest release](/en/download)
- [Install and upgrade Android](/en/guide/android)
- [Quick Start](/en/guide/quick-start)
