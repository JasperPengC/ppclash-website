# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: VitePress 静态站点（官网 + 使用文档一体：Markdown 文档、内置双语 i18n、GitHub Pages 官方部署支持、本地搜索与明暗主题）。用户已确认：中英双语、源码仓库 ppclash-website，由用户站点仓库部署到 jasperpengc.github.io/ppclash/。本环境无图像生成能力，视觉工作按 code-first 执行。

## Users

PP Clash（桌面与 Android mihomo 客户端）的潜在与现有用户：需要整理自己的配置、查看连接状态和管理备份。网站访客分两类：了解客户端能力的评估者（官网首页），以及已完成安装、需要操作指引的使用者（文档）。

## Product Purpose

PP Clash 是跨平台（macOS / Windows / Linux / Android）的开源 mihomo 客户端，管理订阅配置、代理分组和流量路由。本网站提供软件介绍、下载和使用文档，帮助用户了解功能与适用范围，完成安装、导入配置、连接与故障自查。项目不提供节点或订阅服务。

## Positioning

文案以客户端功能为中心：配置管理、规则/全局/直连分流、桌面系统代理与 TUN、Android 系统 VPN、订阅用量与连接记录。说明实际操作和限制，不宣传第三方服务，不承诺特定连接结果。视觉沿用紧凑的桌面工作界面与猫头品牌。

## Operating Context

- 官网托管于 GitHub Pages（用户站点下的 /ppclash/ 路径），源码为本仓库（VitePress）。
- 下载入口指向 GitHub Releases；安装包命名 `PP_Clash-<版本>-<平台>-<架构>.*`。
- 真实产品源码、双语 README、产品截图位于同级仓库 `../PPClash`。
- 界面截图使用演示数据，站内展示必须标注。

## Capabilities and Constraints

- 站点双语：简体中文（根路径）与 English（`/en/`），内容一一对应。
- **PP Clash 不提供代理节点或订阅服务**——该事实必须在官网显著位置呈现。
- 当前已发布版本为 v0.2.6，各平台安装包已提供。发布说明沿用的运行验证记录属于 v0.2.5，尚未公布本版新增设备运行验收，下载卡片不得继承旧版状态。
- v0.2.5 历史验证范围：macOS Intel、Linux x64 正式包已通过应用启动检查；Windows x64 与 Linux 双架构已通过包内 Node.js/Sub-Store 服务检查，其中 Linux ARM64 使用 QEMU。完整 Windows 应用界面验收、Apple 芯片与 Windows ARM64 目标设备运行仍待完成，Linux ARM64 尚无物理设备测试。不得把启动检查、服务检查或模拟环境写成完整实机验收。
- macOS 需要 13.5+，安装包本地签名、尚未公证；安装文档先说明来源和摘要核验，再介绍系统首次打开提示。
- Linux 需要 WebKitGTK 4.1 与 Ayatana AppIndicator。
- 底层 mihomo；应用 Tauri / Rust / React / TypeScript；AGPL-3.0-only。
- 桌面系统代理不接管 UDP；UDP（如 WebRTC）流量需 TUN。Android 使用系统 VPN，连接时需要用户授权。
- Android 自 v0.2.3 正式发布，要求 Android 7.0+、64 位设备；APK 架构为 arm64-v8a / x86_64。AAB 用于分发，不作为直接安装入口。
- Android 内置分流数据库。
- v0.2.4 内置完整 Sub-Store，本机处理来源与组合、筛选、重命名、脚本、预览、导出与加入应用；桌面与 Android 均可用。
- WebDAV 加密备份覆盖订阅、节点选择、覆写与 Sub-Store 数据，支持历史、计划备份与恢复预览；不是实时同步。服务器密码与备份口令独立，旧备份需要原口令。Android 使用 Keystore 保护凭据。
- v0.2.5 的 Android 弹窗横竖屏、深浅主题、真实键盘与旋转专项已在 ARM64 真机验证；更新状态交互专项使用隔离模拟数据。正式版 v0.2.4 → v0.2.5 已在 x86_64 模拟器通过真实应用入口与系统安装器覆盖升级，订阅和设置保留。
- Android 7.0 与 16 KiB 页设备仅有构建与静态检查，尚无运行验证；系统杀进程后的后台备份唤醒仍待验证。
- 应用更新展示完整发布说明、下载进度、速度与 SHA-256 校验，收起窗口后继续下载/校验，由用户打开安装器确认安装；下载失败可重试，安装器打开失败可重新打开已校验包。桌面更新按本机处理器架构匹配安装包。
- v0.2.6 桌面端首次可选诊断先说明第三方请求，自动检测默认关闭，提供仅手动/允许自动两种选择，设置中可修改。Android 没有这项自动诊断功能或开关；其他联网功能由各自设置控制。出口 IP 与归属查询使用 HTTPS，缺少网络类型或风险数据时显示“未知”。
- 本机普通配置、日志与状态备份并非全部加密；WebDAV 备份正文先加密后上传，保存的密码与口令使用平台凭据存储。诊断包本地导出，分享前需检查脱敏结果。双语入口为 guide/privacy。
- 主要开源组件、第三方许可、对应源码和项目政策需与上游 README 及政策文档一致，双语入口为 guide/about。已移除开发资源支持名单。v0.2.6 Release 提供对应源码、源码清单、许可附件及校验摘要，下载链接仅从当前 Release 的真实附件生成。
- 节点选择与故障切换：测速不切节点；后台保守故障切换（两分钟、两站三轮、十分钟冷却）。这些机制不构成连接质量保证。
- GitHub 仓库地址：<https://github.com/JasperPengC/pp-clash>，集中定义在 `docs/.vitepress/repo.ts` 的 `GITHUB_REPO`。下载页与安装文档的安装包列表由 `ReleaseDownloads.vue` 自动解析最新 Release（构建时快照 + 用户主动检查），不再手写文件名。

## Brand Commitments

- 名称 PP Clash；猫头标志（矢量，明暗两版）为品牌资产。
- 视觉世界继承 `DESIGN.md`（2026-11-15 用户确认的 Liquid Glass 与胶囊桌面方向）：柔白/石墨双主题、蓝色强调 #3568e8（暗色 #78a0ff）、系统字体栈（不加载远程字体）、胶囊控件、16px 卡片圆角、克制玻璃。
- 语气：清楚、克制，描述当前已发布功能。避免服务导购、永久性承诺和绝对化安全表述；操作文档保留与客户端界面一致的技术名词。网站文案与上游项目政策同步。

## Evidence on Hand

- `assets/brand/`：logo-light.svg、logo-dark.svg（猫头 logo）、favicon.svg
- `docs/public/images/`：showcase-light.webp、showcase-dark.webp（2980×1640 桌面与 Android 同屏）及 android-light.webp、android-dark.webp（1840×1876 Android 概览与订阅）；v0.2.4 开发预览，演示数据与绘制的设备外框
- 上游 `README.zh-CN.md` / `README.md`（官方功能与安装事实）
- 上游 `PRODUCT.md` / `DESIGN.md`（产品与视觉权威，已复制到本仓库）

## Product Principles

- 诚实优先：实测状态、演示数据、"不提供节点"，全部如实标注。
- 继承而非再发明：官网是 PP Clash 品牌世界的延伸，不引入新配色、新字体。
- 文档照做即达：每个任务（安装 / 导入 / 接管 / 排查）按顺序可执行，状态可验证。
- 轻松克制：C 端构图，直接的主要动作，克制的辅助信息。

## Accessibility & Inclusion

- 明暗双主题同构；语义色必须伴随可读文字。
- 系统字体栈保证中英文（PingFang SC / Microsoft YaHei）与系统字号偏好兼容。
