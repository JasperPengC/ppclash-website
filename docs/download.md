---
title: 下载
---

# 下载 PP Clash

以下桌面与 Android 安装包自动取自 GitHub Releases 的最新版本，按操作系统与处理器架构选择：

<ReleaseDownloads />

<div class="pp-cta-row">
<a class="VPButton medium brand" href="https://github.com/JasperPengC/pp-clash/releases" target="_blank" rel="noopener">全部版本（GitHub Releases）</a>
<a class="VPButton medium alt" href="guide/quick-start.html">快速上手文档</a>
</div>

::: danger 请自行准备节点
PP Clash 不提供代理节点或订阅服务，请自行准备订阅或配置文件。
:::

::: tip 实测状态
v0.2.5 的 macOS Intel、Linux x64 安装包已通过应用启动检查；Windows x64 与 Linux 双架构已通过包内 Node.js/Sub-Store 服务检查，其中 Linux ARM64 使用 QEMU。完整 Windows 应用界面、Apple 芯片与 Windows ARM64 目标设备运行仍待验证，Linux ARM64 尚无物理设备测试。Android 的本版专项与升级验证见 [Android 使用指南](/guide/android)。
:::

::: info Android 正式版
Android 支持 7.0+ 的 64 位设备，内置 Sub-Store 与 WebDAV 加密备份。多数手机选择 `arm64-v8a` APK；`x86_64` 适用于对应架构设备。详见 [Android 使用指南](/guide/android)。
:::

安装包与 `SHA256SUMS` 应来自同一 Release，校验方法见[下载校验](/guide/install#verify-download)。本次变化见 [v0.2.5 版本更新](/guide/changelog)。已有应用可按[应用更新](/guide/update)查看发布说明、下载并确认安装。

## macOS 首次打开

需要 macOS 13.5 或更高版本。当前安装包使用本地签名，尚未完成 Apple 公证。如果系统阻止打开：

1. 打开“系统设置 → 隐私与安全性”；
2. 在安全提示中找到 PP Clash，选择“仍要打开”。

## Linux 依赖

Linux 需要 WebKitGTK 4.1 和 Ayatana AppIndicator。AppImage 仍使用系统提供的 GTK 和 WebKitGTK 库。

## 下一步

安装完成后，按 [快速上手](/guide/quick-start) 导入订阅、选择节点并开启接管。
