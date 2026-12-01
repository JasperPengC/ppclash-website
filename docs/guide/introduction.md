# 产品介绍

PP Clash 是一款免费的桌面与 Android 代理客户端，用于管理 [mihomo](https://github.com/MetaCubeX/mihomo) 订阅、代理分组和流量路由。

桌面与 Android 均内置完整 Sub-Store 订阅处理与 WebDAV 加密备份。多个代理分组可以分别选择节点，支持规则、全局和直连模式。桌面端通过系统代理或 TUN 接管流量，Android 通过系统 VPN 连接，订阅用量与连接记录随时可查。

## 核心能力

- **订阅与代理分组** — 导入订阅或本地配置，浏览分组、搜索节点、测试延迟、固定常用节点，记住上次的节点选择
- **灵活分流** — 规则、全局、直连模式切换；桌面端使用系统代理或 TUN，Android 使用 VPN
- **连接信息** — 实时流量、活动连接、分流规则、DNS 与内核运行日志
- **快捷操作** — 桌面菜单栏面板可切换订阅、节点和模式；Android 提供悬浮导航、延迟圆环和连接按钮，两端均支持浅色、深色与跟随系统主题
- **订阅组合** — 桌面与 Android 内置 [Sub-Store](/guide/sub-store)，合并来源、筛选与重命名节点，预览后加入应用或导出
- **加密备份** — 将订阅、节点选择、覆写与 Sub-Store 数据备份到自己的 WebDAV 服务器，恢复前可预览，见[备份与恢复](/guide/backup)
- **桌面进阶工具** — 管理内核版本、编辑 YAML / JavaScript [覆写配置](/guide/override)
- **应用更新** — 查看发布说明、下载进度、速度和校验状态，收起窗口后继续下载；校验通过再确认安装，见[应用更新](/guide/update)
- **安全防护** — 默认配置包含加密 DNS、Fake-IP 与规则模式下的 STUN 阻断，桌面端可检测 WebRTC，见[安全防护](/guide/security)

::: danger 请自行准备节点
PP Clash 不提供代理节点或订阅服务。使用前请自行准备订阅链接或配置文件。
:::

## 支持平台

macOS 13.5+（Intel / Apple 芯片）、Windows（x64 / ARM64）、Linux（.deb / .rpm / .AppImage）。

v0.2.5 的 macOS Intel、Linux x64 安装包已通过应用启动检查；Windows x64 与 Linux 双架构已通过包内 Node.js/Sub-Store 服务检查，其中 Linux ARM64 使用 QEMU。完整 Windows 应用界面、Apple 芯片与 Windows ARM64 目标设备运行仍待验证，Linux ARM64 尚无物理设备测试。各架构状态见[下载页](/download)。

Android 支持 7.0+ 的 64 位设备，提供 ARM64 与 x86_64 APK。多数手机选择 `arm64-v8a` APK；`x86_64` 适用于对应架构设备。详见 [Android 使用指南](/guide/android)。

## 技术与许可

- 代理核心：[mihomo](https://github.com/MetaCubeX/mihomo)
- 应用构建：Tauri · Rust · React · TypeScript
- 许可证：[AGPL-3.0-only](https://www.gnu.org/licenses/agpl-3.0.html)

主要开源组件、第三方许可与开发资源支持见[关于与致谢](/guide/about)。

## 下一步

- [下载与安装](/guide/install)
- [快速上手](/guide/quick-start)
