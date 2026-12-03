# 关于与开源

PP Clash 是面向桌面与 Android 的开源 mihomo 客户端，基于 Tauri、Rust、React 和 TypeScript 构建。项目不运营、销售、分销或推荐代理节点与订阅服务，需要自行准备配置。

## 开源项目

感谢以下项目的作者与贡献者提供代码和持续维护。

| 项目 | 在 PP Clash 中的用途 |
| --- | --- |
| [mihomo](https://github.com/MetaCubeX/mihomo) | 代理内核、分流、DNS 与 TUN |
| [Sub-Store](https://github.com/sub-store-org/Sub-Store) | 本地订阅处理、组合与格式转换 |
| [MetaCubeX/meta-rules-dat](https://github.com/MetaCubeX/meta-rules-dat) | 内置的 GeoIP、GeoSite 等分流数据库 |
| [Node.js](https://github.com/nodejs/node) | 桌面与 Android 本地 Sub-Store 服务的运行时 |
| [Tauri](https://github.com/tauri-apps/tauri) | 原生应用框架与平台集成 |
| [React](https://github.com/react/react) | 应用界面 |
| [Phosphor Icons](https://github.com/phosphor-icons/core) | 界面图标 |

客户端内置的 ASN 数据包含 MaxMind 的 GeoLite2 数据，适用相关数据条款，不由应用的 AGPL 许可替代。第三方许可证、数据来源与本地适配说明见源码仓库的 [THIRD_PARTY_NOTICES.md](https://github.com/JasperPengC/pp-clash/blob/main/THIRD_PARTY_NOTICES.md)。

## 对应源码与许可材料 {#source-materials}

v0.2.6 的发布页在安装包之外提供三个独立附件，可从[下载页](/download#release-materials)获取，并使用同一 Release 的 `SHA256SUMS` 校验：

| 材料 | 内容 |
| --- | --- |
| 对应源码 `.tar.gz` | 应用固定快照、组件源码、本地修改、锁定依赖与重建说明 |
| 源码清单 `.json` | 版本、源提交、来源与逐文件摘要 |
| 许可证 `.zip` | 各组件许可证、版权和声明文本 |

安装包也内置第三方许可与署名。GitHub 自动生成的 `Source code (zip/tar.gz)` 只是应用仓库快照，不能代替对应源码附件。

重建前阅读源码包内的 `REBUILD.md` 和仓库的[对应源码说明](https://github.com/JasperPengC/pp-clash/blob/main/SOURCE_CODE.md)。编译器、系统 SDK 等仍需自行准备；可以使用自己的签名证书，重建结果不保证与官方安装包逐字节一致。

## 项目政策与反馈 {#usage}

以下说明与源码仓库的[项目政策](https://github.com/JasperPengC/pp-clash/blob/main/PROJECT_POLICY.md)一致：

- 项目提供客户端开发与维护，不运营、销售、分销或推荐节点及订阅服务，也不提供代购、账号交易或第三方连接担保。
- 仓库、发布页、应用界面和社区不接受节点或订阅服务的广告、邀请码、返利链接及导流内容。
- 不接受以推广、外链、推荐、下载量、注册量或交易返利为条件的赞助。开源依赖的署名和源码链接保留在第三方声明中。
- 第三方配置、节点、脚本、镜像和网络服务由各自提供方维护，请自行核对来源。
- 不受理明确用于违法活动的定制、排障、部署或推广请求。涉嫌违法或侵权的内容按适用规定处理。

使用和分发软件时，请遵守所在地法律、网络接入要求及第三方服务规则。安全设置作用于当前配置和已接管的流量，应用内诊断只反映本次检测结果。

维护规则不增加许可证之外的商业、地域或用途限制。AGPL 和第三方许可证规定的权利与义务仍需遵守。

- 数据与第三方请求：[隐私与网络诊断](/guide/privacy)。
- 一般故障与功能建议：[贡献指南](https://github.com/JasperPengC/pp-clash/blob/main/CONTRIBUTING.md)。
- 漏洞或凭据泄露：[安全报告](https://github.com/JasperPengC/pp-clash/blob/main/SECURITY.md)，按说明使用私密报告入口。

## 源码与许可

PP Clash 源码位于 [JasperPengC/pp-clash](https://github.com/JasperPengC/pp-clash)，采用 [AGPL-3.0-only](https://github.com/JasperPengC/pp-clash/blob/main/LICENSE) 许可。

官网与使用文档源码位于 [JasperPengC/ppclash-website](https://github.com/JasperPengC/ppclash-website)。上面的 AGPL 声明针对客户端，不自动替代官网自身代码、字体和其他素材各自的授权。官网使用 VitePress、Vue 和 Manrope，第三方许可随站点提供，见[官网第三方声明](/licenses/website-notices.txt)。

公开反馈请勿附带真实订阅、凭据、访问记录或未经检查的诊断包。涉及侵权或政策问题，请在[站点仓库 Issue](https://github.com/JasperPengC/ppclash-website/issues)提供页面地址与不含敏感信息的说明；需要提交私密材料时先请求私密渠道。
