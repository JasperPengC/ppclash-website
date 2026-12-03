# PP Clash 官网与使用文档

PP Clash 的产品官网 + 使用文档，一体站：**VitePress** 构建，中英双语，托管在 [GitHub Pages](https://pages.github.com)。

- 简体中文：根路径 `/`
- English：`/en/`

## 本地开发

```bash
npm install
npm run dev        # 开发服务器（默认 http://localhost:5173/ppclash/）
npm test           # 安装包/源码材料解析、链接来源校验、版本验证与缓存回归检查
npm run build      # 构建到 docs/.vitepress/dist
npm run preview    # 本地预览构建产物
```

> 首次查看“官网第三方声明”前先运行一次 `npm run build`；开发服务器读取最近一次构建生成的许可文件。

> 开发服务器也带着 base 子路径，访问 `http://localhost:5173/ppclash/`。

## 目录结构

```text
docs/
├── .vitepress/
│   ├── config.mts        # 导航、侧栏、搜索、双语、base 路径
│   ├── site-notices.ts  # 按构建图生成第三方许可，预览时读取最近构建产物
│   ├── repo.ts           # 全站 GitHub 链接的唯一来源（已指向 JasperPengC/pp-clash）
│   └── theme/
│       ├── index.ts      # 品牌插槽（导航/Hero 猫头 logo）
│       ├── release.ts    # Release 资源解析（安装包命名 → 平台 / 架构 / 格式）
│       ├── releases.data.ts # 构建时读取最新 Release 作为静态快照
│       ├── custom.css    # 令牌、浏览器表面、导航、文档页样式
│       ├── home.css      # 首页四段布局、桌面与 Android 产品预览、分流演示、终端卡和 FAQ
│       └── components/
│           ├── ThemeImage.vue      # 明暗两版图片切换组件
│           ├── AppearanceSwitch.vue # 三态外观下拉菜单（跟随系统/浅色/深色）
│           ├── OverlayScrollbar.vue # macOS 式覆盖滚动条
│           ├── RoutingDemo.vue      # 首页签名交互：分流模式/接管开关/节点选择
│           ├── ReleaseDownloads.vue # 下载列表：自动解析最新 Release（构建快照 + 用户主动检查）
│           └── RevealOnScroll.vue   # 渐显 + 视差 + 导航状态引擎
├── index.md              # 首页（中文）
├── download.md           # 下载页（中文）
├── guide/                # 中文使用文档，含应用更新、Android、备份、隐私诊断与开源说明
├── en/                   # English 镜像（index/download/guide）
└── public/
    ├── brand/            # 猫头 logo（明/暗/favicon）
    └── images/           # 桌面与 Android 同屏截图 + Android 双屏截图（明/暗成对）

package.json / package-lock.json # 构建依赖与脚本
```

> ⚠️ 首页 `docs/index.md` 与 `docs/en/index.md` 整页是 HTML：**段落内部不要留空行**，否则 Markdown 会把缩进 4 空格以上的 HTML 当成代码块，页面上会直接显示标签源码。

## 部署到 GitHub Pages

源码放在公开仓库 `JasperPengC/ppclash-website`；用户站点仓库 `JasperPengC/JasperPengC.github.io` 负责构建并将产物发布到 `ppclash/`，因此网址为 `https://jasperpengc.github.io/ppclash/`。源码仓库名与网站 URL 路径彼此独立。

首次部署时，在用户站点仓库启用 **Settings → Pages → Build and deployment → Source → GitHub Actions**，然后运行该仓库的 `Deploy PPClash website` 工作流。更新源码后，再手动运行同一工作流发布最新版本。

默认 `BASE` 为 `/ppclash/`。更换网站路径时，更新 `docs/.vitepress/config.mts`、用户站点仓库中的部署工作流 `VITEPRESS_BASE` 以及工作流打包目录。

### ★ 部署前确认

- `docs/.vitepress/repo.ts` 的 `GITHUB_REPO` — 全站 GitHub / Releases 链接与下载列表的唯一来源，当前为 `https://github.com/JasperPengC/pp-clash`；
- 用户站点仓库名称必须是 `<用户名>.github.io`；部署工作流把网站放在其中的 `ppclash/` 路径。

### 下载列表如何更新

下载页与「下载与安装」文档里的安装包列表不手写：构建时读取一次最新 Release 写进静态页面，访客点击“向 GitHub 检查最新版本”后才请求 GitHub 公开接口，页面载入不自动发起该请求。会话缓存有效期为 30 分钟，且不会用旧缓存覆盖较新的构建快照；两头都取不到时回退为命名规则表。已有平台的新版本安装包通常可在主动检查后更新；新增平台、文件命名变更、功能文案与版本说明仍需更新官网源码并重新部署。

下载组件支持 macOS、Windows、Linux 和 Android，Android 仅展示可直接安装的 ARM64 / x86_64 APK，不将 AAB 当作安装包。Android 设备优先显示 Android 分组。运行验证记录按版本与架构维护，只有与显示版本一致的记录才会用于下载卡片；缺少记录时显示中性提示。对应源码、源码清单与许可证下载也从当前 Release 的真实附件生成，不预设不存在的地址。

## 内容来源与同步

- 已发布功能、安装包命名、实测状态与迁移注意事项以 `JasperPengC/pp-clash` 的 GitHub Release 为准，并核对同级 `PPClash` 仓库的双语 README 与实现。开发中的功能不能提前标成已发布。
- 本次文档对齐 v0.2.6：桌面端首次诊断选择、默认关闭自动检测、HTTPS IP 查询、缺失信息显示“未知”，以及对应源码与许可材料。双语隐私指南位于 `guide/privacy.md`，开源和项目说明位于 `guide/about.md`，版本说明位于 `guide/changelog.md`。项目政策、隐私与安全反馈入口跟随上游文档；已移除开发资源支持名单。
- 四张截图（`showcase-*.webp`、`android-*.webp`）与猫头 logo 来自上游 `PPClash/assets/readme/`。v0.2.4 截图从开发预览截取，使用演示数据与绘制的设备外框；首页和 Android 指南明确标注。替换截图时同步图片 URL 的版本参数，检查明暗与移动端展示。
- v0.2.6 未更换截图，保留图片的 v0.2.4 版本参数与图注，不将旧截图标成新版本界面。v0.2.6 发布说明中的设备与升级验证记录仍属于 v0.2.5；不能作为新安装包的运行验证。新增验证记录时，在 `release.ts` 中按实际版本维护。
- 网站文案以开源客户端、配置管理和连接状态为中心；宣传语、搜索摘要、下载按钮与文档同步检查，避免服务推广、永久性承诺与绝对化安全表述。技术说明保留实际功能名称，项目范围以当前上游政策为准。
- 项目范围、赞助规则、反馈与数据处理说明对照源码仓库的 `PROJECT_POLICY.md`、`PRIVACY.md`、`SECURITY.md`、`SOURCE_CODE.md` 和第三方声明同步；当前核对提交为 `611cbac`。官网额外说明自身托管、搜索和版本检查行为，不把客户端政策误用于网站。
- 双语必须成对修改：`docs/**`（中文）与 `docs/en/**`（English）一一对应。
