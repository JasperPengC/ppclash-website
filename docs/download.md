---
title: 下载
---

# 下载 PP Clash

请按操作系统与处理器架构选择安装包。下载文件由 GitHub Releases 提供。

<ReleaseDownloads />

<div class="pp-cta-row">
<a class="VPButton medium brand" href="https://github.com/JasperPengC/pp-clash/releases" target="_blank" rel="noopener">全部版本（GitHub Releases）</a>
<a class="VPButton medium alt" href="guide/quick-start.html">快速上手文档</a>
</div>

::: info 使用前准备配置
PP Clash 不提供代理节点或订阅服务。请使用有权使用的配置，并遵守所在地法律和网络接入要求，详见[项目范围](/guide/about#usage)。
:::

::: info 验证记录
v0.2.6 已提供各平台安装包。发布说明中的设备启动、服务检查与 Android 升级记录仍对应 v0.2.5，尚未公布本版新增的设备运行验收记录。历史验证范围见[版本更新](/guide/changelog)，不能直接作为本版的验证结论。
:::

::: info Android 正式版
Android 支持 7.0+ 的 64 位设备，内置 Sub-Store 与 WebDAV 加密备份。多数手机选择 `arm64-v8a` APK；`x86_64` 适用于对应架构设备。详见 [Android 使用指南](/guide/android)。
:::

安装包与 `SHA256SUMS` 应来自同一 Release，校验方法见[下载校验](/guide/install#verify-download)。本次变化见 [v0.2.6 版本更新](/guide/changelog)。已有应用可按[应用更新](/guide/update)查看发布说明、下载并确认安装。

## macOS 首次打开

需要 macOS 13.5 或更高版本。当前安装包使用本地签名，尚未完成 Apple 公证。先核对发布仓库并完成[下载校验](/guide/install#verify-download)。确认信任该版本后，如系统阻止打开，可选择：

1. 打开“系统设置 → 隐私与安全性”；
2. 在安全提示中找到 PP Clash，选择“仍要打开”。

## Linux 依赖

Linux 需要 WebKitGTK 4.1 和 Ayatana AppIndicator。AppImage 仍使用系统提供的 GTK 和 WebKitGTK 库。

## 下一步

安装完成后，按 [快速上手](/guide/quick-start) 导入订阅、选择节点并开启接管。
