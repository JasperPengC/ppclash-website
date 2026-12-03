# Privacy & Network Diagnostics

This page covers the website separately from the v0.2.6 desktop and Android clients. See the repository's [privacy notice](https://github.com/JasperPengC/pp-clash/blob/main/PRIVACY.md) for full client details. Older installations need an update to receive the new diagnostic choices and HTTPS queries.

## Website requests and storage {#website}

The website is maintained by the GitHub account `JasperPengC` and hosted on GitHub Pages. It has no account registration, advertising or visitor analytics scripts, and accepts no subscription, configuration or diagnostic uploads. Images, fonts and the search index are served by the site itself.

GitHub Pages records visitor IP addresses for security purposes, including visits without a GitHub login. GitHub processes these logs. See the [GitHub Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) and [Pages data collection](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages#data-collection) for its practices and contact channels.

| Feature | Data and trigger | Retention and controls |
| --- | --- | --- |
| Documentation search | Terms are matched against the local index in the current page, without sending them to the project or a search provider | Terms are not persisted and clear on reload; loading this version removes terms saved by older versions |
| Display preferences | Browser local storage: `pp-appearance` and `vitepress:local-search-detailed-list` | Kept until site data is cleared; used for appearance only |
| Download list | Initially shows the release saved when the website was last updated. Only clicking **Check latest on GitHub** contacts the GitHub API, which receives your request IP and browser request information; no search terms, subscriptions or configurations are sent | The result uses `pp-latest-release` in tab session storage and is not reused after 30 minutes; closing the session or clearing site data removes it |
| System detection | Reads device identification locally to order installer groups | Not separately uploaded or persisted |
| External links and downloads | Clicking sends a request to GitHub, its download service or the linked site | The recipient applies its own rules; this site sets a no-referrer policy |

GitHub is a service outside mainland China. Hosting, explicit release checks, downloads and external links may involve processing outside mainland China. You choose whether to check, download or follow links; documentation and the saved download list remain usable without a release check. Choosing not to run further checks does not recall requests already sent.

Clear the site's local and session storage through your browser's site settings. Other paths on the same `github.io` hostname share its browser origin, so clearing site data may also remove their preferences. For hosting-provider log retention, access or deletion, use the channels in GitHub's privacy statement.

For website privacy questions, post a non-sensitive summary in the [website issue tracker](https://github.com/JasperPengC/ppclash-website/issues). Keep credentials, browsing records and diagnostic bundles private. Use the security reporting channel below for suspected exposures or vulnerabilities.

## Choose when to run diagnostics

Before the first optional desktop network diagnostic, **Network diagnostics and privacy** (网络诊断与隐私) explains the recipients, purpose and information involved. Automatic diagnostics are off by default. Choose:

- **Manual checks only** (仅手动检测): use a check or refresh button when needed.
- **Allow automatic checks** (允许自动检测): while connected, opening Overview or changing the outbound route triggers exit-IP, IP metadata, service connectivity and DNS / WebRTC checks after the route stays stable for about five seconds. Switching pages or reopening the window on the same route reuses cached results.

Closing the notice does not start the pending check. Later, turn off **Settings → Diagnostics & logs → Automatic network diagnostics** (自动网络诊断) to return to manual checks.

Turning this off cancels checks that have not started and stops further requests. Requests already sent cannot be recalled. Proxy connections, DNS, subscription updates, node latency tests, failover, app updates and WebDAV backups have separate controls.

Android Overview does not have this automatic diagnostic feature or its switch. Node tests, subscriptions, updates and backups continue to use their own controls.

## Services contacted by checks

| Check | Recipient and information |
| --- | --- |
| Exit IP | `api.ipify.org` and `ifconfig.me` receive probe requests and can see the request's source IP |
| IP metadata | `ipwho.is` receives the exit IP being queried; other metadata queries may also use `ipapi.co` or `api.ip.sb` |
| Service connectivity | Google, YouTube, GitHub, ChatGPT and Anthropic receive probe requests |
| DNS / WebRTC | DNS checks resolve `www.apple.com`; in-app WebRTC checks may contact Google STUN when STUN protection is disabled |

In v0.2.6, exit-IP and IP metadata queries use HTTPS and reject redirects to HTTP. HTTPS encrypts transport; the recipient still sees the query. Routing determines whether a request uses the proxy, and each service applies its own data policies.

When a service supplies no network-type or risk information, the app shows **Unknown**. Location alone is not treated as evidence of a residential IP or low risk. Checks also do not establish that other apps or every network path are leak-free; see [Network Policy & Checks](/en/guide/security).

## Local data and backups

Subscription URLs and content, node configuration, settings, Sub-Store data and logs are stored locally. Ordinary configuration, logs and local state backups are not all encrypted. WebDAV backup content is encrypted locally with your backup passphrase before upload to your server.

Saved WebDAV passwords and backup passphrases use platform credential storage: macOS Keychain, Windows Credential Manager, Linux Secret Service or Android Keystore. This does not encrypt all other application data.

Your WebDAV server can still see filenames, sizes, timestamps and request sources. Deleting a local subscription or uninstalling the app does not automatically remove platform credentials, backup history or remote WebDAV copies; handle them separately. See [Backup & Restore](/en/guide/backup).

## Other network activity

The automatic diagnostic switch does not control these features:

- Importing, refreshing and automatically updating subscriptions contacts the subscription server, including any authentication data in the URL.
- Node tests use Google's `generate_204` or GitHub by default. Automatic failover also probes ChatGPT and may continue in the background when enabled.
- App, core and resource updates contact GitHub, update sources or configured mirrors. Startup update checks are on by default and can be disabled in Settings. A download proxy can see the download target and request source.
- Default DNS uses Tencent/Ali DoH and Cloudflare/Google encrypted resolvers, with `223.5.5.5` for bootstrap resolution. Bootstrap queries may use plaintext; custom configurations can change recipients and routing.
- Sub-Store processors can access local files and the network.

Subscription, resource and custom update URLs may use HTTP. Requests, tokens in URLs and responses can then be read or modified in transit. Prefer trusted HTTPS sources. Encrypted DNS does not hide queries from the resolver.

**Older versions:** v0.2.5 and earlier published releases may run diagnostics automatically when Overview opens while connected and may query `ip-api.com` over HTTP. Diagnostic choices and HTTPS IP queries are available from v0.2.6.

Third-party services may process data outside your country or region under their own policies. The client requires no project account and has no built-in service that centrally uploads subscriptions, browsing traffic or diagnostic bundles to maintainers. See the [repository privacy notice](https://github.com/JasperPengC/pp-clash/blob/main/PRIVACY.md) for the full list of triggers and recipients.

## Sharing diagnostics and feedback

Desktop diagnostic bundles are exported locally and include redacted state, system information and some logs. Redaction may miss usernames in paths, node names, IPs or other information. Unpack and review the files before sharing, and remove anything unnecessary.

For ordinary issues, follow the [contribution guide](https://github.com/JasperPengC/pp-clash/blob/main/CONTRIBUTING.md). For suspected vulnerabilities, exposed credentials or privacy problems, follow the [security reporting policy](https://github.com/JasperPengC/pp-clash/blob/main/SECURITY.md) and use the private reporting channel. Keep sensitive material out of public issues.

When you submit an issue, pull request or security report on GitHub, GitHub processes your account information and submission. Authorized maintainers use it to reply, investigate and fix problems. Public content can be viewed and copied. To request correction or deletion, edit your own content and contact maintainers through the original channel without reposting sensitive information. Platform caches and third-party copies remain subject to their retention policies.

If private security reporting is unavailable, post only a non-sensitive summary and request a private channel first. The project has no fixed response time or maintenance plan covering every historical release.
