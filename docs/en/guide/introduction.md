# Introduction

PP Clash is an open-source [mihomo](https://github.com/MetaCubeX/mihomo) client for desktop and Android. It manages subscription configurations, proxy groups and traffic routing.

Desktop and Android include the full Sub-Store service and encrypted WebDAV backups. Multiple proxy groups can each select their own node, with Rule, Global and Direct modes. Desktop captures traffic through System Proxy or TUN, while Android uses the system VPN. The interface displays subscription usage and connection records.

## Core features

- **Subscriptions & proxy groups** — import a subscription or local config, browse groups, search nodes, test latency, pin nodes and remember node selections
- **Traffic routing** — Rule / Global / Direct modes; System Proxy or TUN on desktop, VPN on Android
- **Connection info** — live traffic, active connections, routing rules, DNS and core logs
- **Quick controls** — the desktop tray panel switches subscriptions, nodes and modes; Android offers floating navigation, a latency ring and a connection button. Both support Light, Dark and System themes
- **Subscription collections** — built-in [Sub-Store](/en/guide/sub-store) on desktop and Android combines sources, filters and renames nodes, and previews results before adding them to the app or exporting
- **Encrypted backups** — back up subscriptions, node selections, overrides and Sub-Store data to your WebDAV server, with a preview before restore; see [Backup & Restore](/en/guide/backup)
- **Desktop tools** — manage core versions and edit YAML / JavaScript [Overrides](/en/guide/override)
- **App updates** — read release notes and track download progress, speed and verification. Downloads continue when the window is collapsed; confirm installation after verification. See [App Updates](/en/guide/update)
- **Network policy & checks** — DNS, Fake-IP and STUN policies, with a choice of when to run desktop exit-IP and connectivity checks; see [Network Policy & Checks](/en/guide/security) and [Privacy & Network Diagnostics](/en/guide/privacy)

::: info Prepare your configuration
PP Clash does not provide proxy nodes or subscription services. Use configurations you are authorized to access, and follow local laws and network access requirements. See [Scope of use](/en/guide/about#usage).
:::

## Platforms

macOS 13.5+ (Intel / Apple silicon), Windows (x64 / ARM64), Linux (.deb / .rpm / .AppImage).

v0.2.6 provides platform installers. App launch, service and Android upgrade records in its release notes still describe v0.2.5; no new device runtime validation records are published for this release. See [Release Notes](/en/guide/changelog) for the earlier scope, which does not establish validation of the current packages.

Android supports 64-bit Android 7.0+ devices, with ARM64 and x86_64 APKs. Most phones use the `arm64-v8a` APK; choose `x86_64` for devices with that architecture. See the [Android Guide](/en/guide/android).

## Tech & license

- Proxy core: [mihomo](https://github.com/MetaCubeX/mihomo)
- Built with: Tauri · Rust · React · TypeScript
- License: [AGPL-3.0-only](https://www.gnu.org/licenses/agpl-3.0.html)

See [About & Open Source](/en/guide/about) for the main components, corresponding source, license materials and project policy.

## Next steps

- [Download & Install](/en/guide/install)
- [Quick Start](/en/guide/quick-start)
