# About & Open Source

PP Clash is an open-source mihomo client for desktop and Android, built with Tauri, Rust, React and TypeScript. The project does not operate, sell, distribute or recommend proxy nodes or subscriptions. Bring your own configuration.

## Open-source projects

Thank you to the authors and contributors of these projects for sharing and maintaining their work.

| Project | Used in PP Clash for |
| --- | --- |
| [mihomo](https://github.com/MetaCubeX/mihomo) | Proxy core, routing, DNS and TUN |
| [Sub-Store](https://github.com/sub-store-org/Sub-Store) | Local subscription processing, collections and conversion |
| [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat) | Bundled GeoIP, GeoSite and other routing databases |
| [Node.js](https://github.com/nodejs/node) | Runtime for the local Sub-Store service on desktop and Android |
| [Tauri](https://github.com/tauri-apps/tauri) | Native app framework and platform integration |
| [React](https://github.com/react/react) | Application UI |
| [Phosphor Icons](https://github.com/phosphor-icons/core) | Interface icons |

See [THIRD_PARTY_NOTICES.md](https://github.com/JasperPengC/pp-clash/blob/main/THIRD_PARTY_NOTICES.md) in the source repository for third-party licenses, source references and local adaptations.

The client’s bundled ASN database includes GeoLite2 data created by MaxMind. The data has its own terms and is not covered by the application’s AGPL license; see the repository’s third-party notices above.

## Corresponding source and licenses {#source-materials}

The v0.2.6 release provides three separate materials alongside the installers. Get them from [Downloads](/en/download#release-materials) and verify them with `SHA256SUMS` from the same release:

| Material | Contents |
| --- | --- |
| Corresponding source `.tar.gz` | Fixed application snapshot, component sources, local changes, locked dependencies and rebuild instructions |
| Source manifest `.json` | Version, source commit, origins and per-file digests |
| Licenses `.zip` | Component licenses, copyright and notice texts |

Installers also include third-party licenses and notices. GitHub's automatic `Source code (zip/tar.gz)` downloads are only application repository snapshots and do not replace the corresponding-source archive.

Before rebuilding, read `REBUILD.md` in the archive and the repository's [corresponding-source guide](https://github.com/JasperPengC/pp-clash/blob/main/SOURCE_CODE.md). Compilers, system SDKs and other prerequisites must be supplied separately. You may use your own signing certificate; rebuilds are not guaranteed to match official installers byte for byte.

## Project policy and feedback {#usage}

These terms reflect the source repository's [project policy](https://github.com/JasperPengC/pp-clash/blob/main/PROJECT_POLICY.md):

- The project develops and maintains the client. It does not operate, sell, distribute or recommend nodes or subscriptions, arrange account purchases or trading, or guarantee third-party connections.
- The repository, releases, app and community do not accept node or subscription advertising, invitation codes, referral links or promotional traffic.
- Sponsorship tied to promotion, links, recommendations, downloads, registrations or referral commissions is not accepted. Open-source attribution and source links remain in the third-party notices.
- Third-party configurations, nodes, scripts, mirrors and network services are maintained by their providers. Check their sources before use.
- Requests for customization, troubleshooting, deployment or promotion clearly intended for illegal activity are not accepted. Suspected illegal or infringing content is handled under applicable rules.

Use and distribute the software in accordance with local laws, network access requirements and third-party service rules. Security settings apply to the current configuration and captured traffic; in-app diagnostics only describe the checks performed.

This maintenance policy adds no commercial, geographic or use restrictions to the licenses. The rights and obligations in AGPL and the component licenses still apply.

- Data and third-party requests: [Privacy & Network Diagnostics](/en/guide/privacy).
- Bugs and feature requests: [Contributing](https://github.com/JasperPengC/pp-clash/blob/main/CONTRIBUTING.md).
- Vulnerabilities or exposed credentials: use the private channel in the [security reporting policy](https://github.com/JasperPengC/pp-clash/blob/main/SECURITY.md).

## Source and license

PP Clash source is available at [JasperPengC/pp-clash](https://github.com/JasperPengC/pp-clash) under [AGPL-3.0-only](https://github.com/JasperPengC/pp-clash/blob/main/LICENSE).

Website and documentation source is at [JasperPengC/ppclash-website](https://github.com/JasperPengC/ppclash-website). The AGPL statement above applies to the client and does not replace the separate permissions for website code, fonts or other assets. The site uses VitePress, Vue and Manrope; see the bundled [website third-party notices](/licenses/website-notices.txt).

Keep real subscriptions, credentials, browsing records and unreviewed diagnostic bundles out of public feedback. For copyright or policy concerns, provide the page URL and a non-sensitive summary in the [website issue tracker](https://github.com/JasperPengC/ppclash-website/issues). Request a private channel before sending private materials.
