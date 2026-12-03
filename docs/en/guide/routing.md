# Takeover & Routing

## Outbound modes

On desktop, switch modes at the top right of the window or in the quick panel. On Android, use the top of the overview:

- **Rule**: forward according to the subscription's routing rules (recommended);
- **Global**: send traffic captured by the core through the proxy;
- **Direct**: connect traffic captured by the core directly.

## Desktop System Proxy and TUN

The two takeover modes have independent switches: with TUN on, the app blocks turning on the system proxy until TUN is turned off.

| | System proxy | TUN |
| --- | --- | --- |
| Scope | Apps that follow system proxy settings | TCP and UDP routed through the virtual interface |
| UDP | Not taken over | Can be captured, depending on routing |
| Typical case | Everyday browsing | Apps that need UDP, such as WebRTC |

The system proxy shows its real listening port; TUN shows the actual network interface and stack state, and displays "unconfirmed" when reading fails. Capture depends on the interface, stack and routing. Enabling TUN does not establish that every app or network path uses the proxy.

::: tip UDP routing scope
The system proxy does not take over UDP. To route UDP traffic used by WebRTC and similar protocols, enable TUN.
:::

## Android VPN capture

Android captures traffic through the system VPN service. Tap the connection button on Overview and allow the VPN request. Traffic is routed according to the selected outbound mode. Tap the same button to disconnect. See [Android Guide](/en/guide/android) for first-time setup.

## Node selection and failover

- Speed tests never switch nodes; a single site failing or a 403/429 does not trigger a node switch;
- Conservative background failover follows the established rules (two minutes, two sites × three rounds, ten-minute cooldown);
- Pinned nodes always win; confirm the connection state on the overview's current node and latency.

## Reading group and node information

- Group names and rules come from your subscription; the app does not change routing based on group names;
- Node references show selection relationships, not the complete path taken by traffic;
- If the configuration or runtime state cannot identify the current exit, the app shows "Unknown".
