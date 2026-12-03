# Quick Start

After installing, follow these steps to import a configuration and check the connection status. Android requirements and navigation are covered in the [Android Guide](/en/guide/android).

## 1. Import a subscription or local config

Open PP Clash and go to the subscriptions page:

- **Subscription URL**: paste your own configuration subscription URL;
- **Local file**: pick a local Clash configuration file to import.

Imports validate the configuration and preserve usable data on failure. On Android, open Subscriptions in the bottom navigation; local files are selected through the system file picker.

::: info Prepare your configuration
PP Clash does not provide proxy nodes or subscription services. Use configurations you are authorized to access, and follow local laws and network access requirements. See [Scope of use](/en/guide/about#usage).
:::

::: tip First launch on macOS
Check the release source and SHA-256 digest before deciding whether to trust the package. See [Download & Install](/en/guide/install#macos) for first-launch prompts and limitations.
:::

## 2. Pick a node

Go to the proxies page (代理节点):

- Group names and structure come from your subscription — browse by their real names;
- Search nodes and tap the lightning icon to test latency;
- Select a node, then pin it if you like. Speed tests report latency without switching nodes automatically.

Your node selection is remembered between sessions. On Android, tap the current node name on the overview to open Nodes, or tap the latency ring to test it.

## 3. Enable takeover

### Desktop

Back on the overview, enable what you need:

- **System proxy**: takes over system-proxy traffic and shows the real listening port; UDP is not taken over;
- **TUN**: handles TCP and UDP routed through its virtual interface; the actual scope depends on the interface, stack and routing. Enable it when UDP traffic such as WebRTC needs the proxy.

The two takeovers have independent switches: with TUN on, the app blocks turning on the system proxy until TUN is turned off. Starting either takeover launches the mihomo core automatically; stopping the last one stops the core.

### Android

On Overview, tap the connection button and allow the system VPN request. Confirm the Connected status; tap again to disconnect. Rule, Global and Direct modes are at the top of the overview.

## 4. Confirm the state

The desktop overview's first screen shows:

- The current node with its latency ring (tap to re-test);
- Upload and download rates with recent peaks;
- Service connectivity results;
- Current subscription usage and expiry.

The Android overview shows your current node, latency, uptime and live upload/download rates. Usage and expiry are available in Subscriptions.

## First desktop network diagnostic

When an optional diagnostic is first triggered while connected, **Network diagnostics and privacy** (网络诊断与隐私) explains which third-party services receive exit-IP, connectivity and DNS / WebRTC requests.

Choose **Manual checks only** (仅手动检测) or **Allow automatic checks** (允许自动检测). Automatic checks are off by default; closing the notice does not start the pending check. Change the choice later under **Settings → Diagnostics & logs → Automatic network diagnostics**. Android does not have this automatic diagnostic switch. See [Privacy & Network Diagnostics](/en/guide/privacy).

## Daily use

- Tray/menu bar quick panel (macOS menu bar / Windows system tray): switch subscriptions, nodes and outbound mode without returning to the main window;
- Android bottom navigation opens Nodes, Subscriptions, Connections and More; traffic statistics, routing rules, DNS and logs are under More;
- Use [Sub-Store](/en/guide/sub-store) to combine sources or filter nodes, then preview and add the result to the app;
- Before moving devices, create an encrypted WebDAV backup in [Backup & Restore](/en/guide/backup) and confirm the upload succeeded.
- Check Settings for later releases, read the notes, download and verify, then confirm installation. See [App Updates](/en/guide/update).

Next: details on [Takeover & Routing](/en/guide/routing), or see [Network Policy & Checks](/en/guide/security).
