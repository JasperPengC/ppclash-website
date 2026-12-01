# 版本更新

这里记录与使用和升级相关的变化。安装包始终以[下载页](/download)读取的 GitHub 最新正式 Release 为准。

## v0.2.5 · 应用更新与移动端弹窗

发布于 2026 年 12 月 1 日。[查看 GitHub 完整发布说明](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.5)。

### 应用更新

更新窗口展示完整发布说明、下载进度、速度与校验状态。收起窗口后继续下载和校验；校验通过后再打开安装器，由用户确认安装。下载失败可重新下载，安装器打开失败可重试。桌面端按本机处理器架构选择安装包。操作步骤见[应用更新](/guide/update)。

### 移动端弹窗

统一弹窗在可视区域中的居中、安全边距和内容滚动。手机横屏、旋转或弹出软件键盘时，操作按钮保持可达。源码 README 同时补充主要开源项目用途与开发资源支持，见[关于与致谢](/guide/about)。

### 本版验证范围

- macOS Intel 与 Linux x64 正式包通过应用启动检查；Windows x64 与 Linux 双架构通过包内 Node.js/Sub-Store 服务检查，Linux ARM64 使用 QEMU。
- 完整 Windows 应用界面验收、Apple 芯片与 Windows ARM64 目标设备运行仍待完成，Linux ARM64 尚无物理设备测试。
- Android 弹窗横竖屏、深浅主题、真实键盘与旋转专项已在 ARM64 真机验证；更新状态交互专项使用隔离模拟数据。
- 正式版 Android v0.2.4 → v0.2.5 已在 x86_64 模拟器通过真实应用入口与系统安装器覆盖升级，订阅和设置保留；正式 APK 的弹窗与真实键盘检查通过。
- 真实 HTTPS 下载、进度与 SHA-256 校验，以及错误校验值、降级和外部路径拒绝检查通过。
- Android 7.0 与 16 KiB 页设备仍只有构建和静态检查；系统杀进程后唤醒后台备份任务仍待验证。

## v0.2.4 · 订阅组合与加密备份

发布于 2026 年 11 月 27 日。[查看 GitHub 完整发布说明](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.4)。

### 内置完整 Sub-Store

桌面与 Android 都可合并订阅来源、筛选和重命名节点、运行处理脚本，再预览、导出或加入应用。处理失败会显示对应步骤与原因。批量选择默认收起，点击“批量操作”后显示复选框。见 [Sub-Store 订阅组合](/guide/sub-store)。

### WebDAV 加密备份与恢复

将订阅、节点选择、覆写与 Sub-Store 数据备份到自己的 WebDAV 服务器，支持历史记录、每天或每周备份与恢复预览。服务器密码和备份口令分别设置，恢复旧备份需要原口令；这不是多设备实时同步。见[备份与恢复](/guide/backup)。

### Android 与桌面修正

- Android 接入完整 Sub-Store 运行时、Keystore 凭据存储、分流资源更新和后台备份任务。
- 修复 Android VPN 停止与重新连接时的监听器、旧请求处理，调整系统导航栏安全区、键盘弹层与小屏概览。
- 修复 macOS 关闭窗口后重新打开的行为。
- 统一页面表单、按钮与间距，备份密码和口令使用密码输入。

### 安装与升级

- macOS 需要 13.5+，安装包仍为本地签名、未完成 Apple 公证。
- Android 正式版 v0.2.3 → v0.2.4 覆盖升级已在 x86_64 模拟器验证，订阅与备份设置保留；使用相同签名与对应架构的 APK 更新。
- macOS Intel、Windows x64、Android ARM64 已完成实机业务测试；Linux x64 已运行验证，Linux ARM64 已在 QEMU 验证，Android x86_64 已在 Android 15 模拟器验证。Apple 芯片、Windows ARM64 仍待目标设备测试，Linux ARM64 尚无物理设备测试。
- Android 最后的小屏概览调整尚未补跑 ARM64 真机；Android 7.0 与 16 KiB 页设备仍只有构建和静态检查，系统杀进程后唤醒后台备份任务仍待验证。

## v0.2.3 · Android 正式发布

发布于 2026 年 11 月 20 日。[查看 GitHub 完整发布说明](https://github.com/JasperPengC/pp-clash/releases/tag/v0.2.3)。

### 手机端加入

- 发布 Android ARM64 与 x86_64 APK，支持 Android 7.0+ 的 64 位设备。
- 在手机上管理订阅、切换节点，通过系统 VPN 连接；概览页显示当前节点、延迟与实时流量。
- 分流数据库随应用内置，修复首次导入等待数据库下载的问题；导入过程显示当前阶段。

多数手机选择 ARM64 APK。ARM64 已在 Android 13 手机上验证，x86_64 待实机验证。安装步骤见 [Android 使用指南](/guide/android)。

### 桌面与手机操作统一

订阅卡片统一信息层次与底部操作，调整用量、到期信息和更新、编辑、切换入口，并加入删除确认。

### 覆写合并修正

保留原有条目、追加新条目，冲突按覆写内容处理。规则中的新条目插入首条 `MATCH` / `FINAL` 之前，同条件规则由覆写替换。完整行为与示例见[覆写配置](/guide/override)。

### 升级前注意

- **Android 安装包：**下载 `.apk`；`.aab` 是分发产物，不能直接安装。首次连接需要系统 VPN 授权。
- **实测范围：**macOS Intel、Windows x64、Android ARM64；其他已发布架构仍待实机验证。
- **桌面安装：**macOS 安装包仍为本地签名、未完成 Apple 公证；Linux 需要 WebKitGTK 4.1 与 Ayatana AppIndicator。
- **文件校验：**Release 提供 `SHA256SUMS`，参照[下载校验](/guide/install#verify-download)核对安装包。

## 下一步

- [下载最新版本](/download)
- [Android 安装与升级](/guide/android)
- [快速上手](/guide/quick-start)
