# 版本更新

这里记录与使用和升级相关的变化。安装包始终以[下载页](/download)读取的 GitHub 最新正式 Release 为准。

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
