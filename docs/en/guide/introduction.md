# Introduction

PP Clash is a free proxy client for desktop and Android, managing [mihomo](https://github.com/MetaCubeX/mihomo) subscriptions, proxy groups and traffic routing.

v0.2.4 adds the full Sub-Store service and encrypted WebDAV backups. Multiple proxy groups can each select their own node, with Rule, Global and Direct modes. Desktop captures traffic through System Proxy or TUN, while Android uses the system VPN. Subscription usage and connection records are always available.

## Core features

- **Subscriptions & proxy groups** — import a subscription or local config, browse groups, search nodes, test latency, pin nodes and remember node selections
- **Flexible routing** — Rule / Global / Direct modes; System Proxy or TUN on desktop, VPN on Android
- **Connection info** — live traffic, active connections, routing rules, DNS and core logs
- **Quick controls** — the desktop tray panel switches subscriptions, nodes and modes; Android offers floating navigation, a latency ring and a connection button. Both support Light, Dark and System themes
- **Subscription collections** — built-in [Sub-Store](/en/guide/sub-store) on desktop and Android combines sources, filters and renames nodes, and previews results before adding them to the app or exporting
- **Encrypted backups** — back up subscriptions, node selections, overrides and Sub-Store data to your WebDAV server, with a preview before restore; see [Backup & Restore](/en/guide/backup)
- **Desktop tools** — manage core versions and edit YAML / JavaScript [Overrides](/en/guide/override)
- **Security** — default encrypted DNS, Fake-IP and STUN blocking in Rule mode, with WebRTC checks on desktop, see [Security](/en/guide/security)

::: danger Bring your own nodes
PP Clash does not provide proxy nodes or subscription services. Prepare your own subscription link or configuration file before use.
:::

## Platforms

macOS 13.5+ (Intel / Apple silicon), Windows (x64 / ARM64), Linux (.deb / .rpm / .AppImage).

macOS Intel, Windows x64 and Android ARM64 have been tested on hardware. Linux x64 has passed runtime verification, Linux ARM64 has been verified in QEMU, and Android x86_64 in an Android 15 emulator. Apple silicon and Windows ARM64 still need target-device testing; Linux ARM64 has not been tested on physical hardware.

Android supports 64-bit Android 7.0+ devices, with ARM64 and x86_64 APKs. Most phones use the `arm64-v8a` APK; choose `x86_64` for devices with that architecture. See the [Android Guide](/en/guide/android).

## Tech & license

- Proxy core: [mihomo](https://github.com/MetaCubeX/mihomo)
- Built with: Tauri · Rust · React · TypeScript
- License: [AGPL-3.0-only](https://www.gnu.org/licenses/agpl-3.0.html)

## Next steps

- [Download & Install](/en/guide/install)
- [Quick Start](/en/guide/quick-start)
