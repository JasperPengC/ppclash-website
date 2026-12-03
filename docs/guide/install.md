# 下载与安装

按操作系统与处理器架构选择桌面或 Android 安装包。下方列出 [GitHub Releases](https://github.com/JasperPengC/pp-clash/releases) 上的安装包，可点击按钮检查最新版本。

## 安装包列表

<ReleaseDownloads />

::: info 验证记录
v0.2.6 已提供各平台安装包。发布说明中的设备启动、服务检查与 Android 升级记录仍对应 v0.2.5，尚未公布本版新增的设备运行验收记录。历史验证范围见[版本更新](/guide/changelog)，不能直接作为本版的验证结论。
:::

::: info Android 正式版
Android 支持 7.0+ 的 64 位设备，内置 Sub-Store 与 WebDAV 加密备份。多数手机选择 `arm64-v8a` APK；`x86_64` 适用于对应架构设备。详见 [Android 使用指南](/guide/android)。
:::

## macOS

需要 macOS 13.5 或更高版本。打开 `.dmg`，将 PP Clash 拖入“应用程序”文件夹。

::: warning 首次打开被阻止？
当前 macOS 安装包使用本地签名，尚未完成 Apple 公证。先确认文件来自项目发布仓库并完成[SHA-256 校验](#verify-download)。确认信任该版本后，可在“系统设置 → 隐私与安全性”中为 PP Clash 选择“仍要打开”；不确定来源时请停止安装。
:::

## Windows

更新前先退出正在运行的 PP Clash。运行与处理器架构匹配的 `-setup.exe` 安装程序，按向导完成安装。

## Linux

安装 `.deb` 或 `.rpm` 包，或运行 `.AppImage`。

Linux 需要 WebKitGTK 4.1 和 Ayatana AppIndicator；AppImage 仍使用系统提供的 GTK 与 WebKitGTK 库。

## Android

从上方 Android 分组选择 APK，多数手机使用 `arm64-v8a`，x86_64 设备选择对应包。支持 Android 7.0+，仅限 64 位设备；`.aab` 用于应用分发，不能直接安装。先核对来源和 [SHA-256 摘要](#verify-download)，再决定是否安装。打开 APK 后按 Android 提示操作，连接时需要允许系统 VPN 请求。完整操作见 [Android 使用指南](/guide/android)。

## 校验下载文件 {#verify-download}

从**同一个 Release** 获取安装包与 `SHA256SUMS`，计算安装包的 SHA-256，并与清单中**同名文件**的值比较。以下以 v0.2.6 的 Android ARM64 APK 为例；其他安装包请替换为实际文件名。

macOS：

```bash
shasum -a 256 "ppclash-android-arm64-v8a-v0.2.6.apk"
```

Linux：

```bash
sha256sum "ppclash-android-arm64-v8a-v0.2.6.apk"
```

Windows PowerShell：

```powershell
Get-FileHash "ppclash-android-arm64-v8a-v0.2.6.apk" -Algorithm SHA256
```

摘要一致仅说明文件与该清单相符，不证明软件没有缺陷，也不能代替来源核验或签名验证。确认摘要完全一致后再决定是否安装。如果不一致，请重新从该 Release 下载，不要继续安装损坏或来源不明的文件。

## 下一步

安装完成后进入 [快速上手](/guide/quick-start)。后续版本可按[应用更新](/guide/update)中的步骤下载并确认安装。
