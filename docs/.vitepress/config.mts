import { defineConfig } from 'vitepress'
import { GITHUB_REPO } from './repo'
import { siteNotices } from './site-notices'

// ============================================================================
// ★★★ 部署前必改 / EDIT BEFORE DEPLOY ★★★
//
// 1) 仓库地址：docs/.vitepress/repo.ts 的 GITHUB_REPO —— 全站链接的唯一来源
//
// 2) BASE：用户站点仓库中部署此网站的子路径。
//    - 部署到 https://<用户名>.github.io/ppclash/ → 使用 '/ppclash/'
//    - 部署到用户站点根路径 → 使用 '/'
//
//    也可以不改代码，用环境变量覆盖：VITEPRESS_BASE=/xxx/ npm run build
// ============================================================================

const BASE = process.env.VITEPRESS_BASE || '/ppclash/'

const withBase = (p: string) => BASE + p.replace(/^\//, '')

export default defineConfig({
  base: BASE,
  ignoreDeadLinks: false,
  cleanUrls: false,
  vite: { plugins: [siteNotices()] },
  // 与自建三态开关共用存储键，保证首屏脚本与运行时一致。
  appearance: { storageKey: 'pp-appearance' },

  head: [
    ['meta', { name: 'referrer', content: 'no-referrer' }],
    ['link', { rel: 'icon', href: withBase('/brand/favicon.ico'), sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: withBase('/brand/favicon-32.png') }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: withBase('/brand/apple-touch-icon.png') }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#f7f8fa' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#21252b' }]
  ],

  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' }
  },

  // 顶层 themeConfig：本地搜索是构建期开关，必须写在根级。
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        disableQueryPersistence: true,
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '没有找到结果',
            resetButtonTitle: '清除查询条件',
            displayDetails: '显示详细列表',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  },

  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'PP Clash',
      description: '开源 mihomo 客户端，用于配置管理、连接状态查看、流量分流与 WebDAV 加密备份。适用于 macOS、Windows、Linux 与 Android。',
      themeConfig: {
        nav: [
          { text: '文档', link: '/guide/introduction', activeMatch: '/guide/' },
          { text: '下载', link: '/download', activeMatch: '/download' }
        ],
        sidebar: {
          '/guide/': [
            {
              text: '入门',
              items: [
                { text: '产品介绍', link: '/guide/introduction' },
                { text: '下载与安装', link: '/guide/install' },
                { text: '应用更新', link: '/guide/update' },
                { text: '快速上手', link: '/guide/quick-start' }
              ]
            },
            {
              text: '使用',
              items: [
                { text: 'Android 使用指南', link: '/guide/android' },
                { text: '订阅与分组', link: '/guide/subscription' },
                { text: 'Sub-Store 订阅组合', link: '/guide/sub-store' },
                { text: '备份与恢复', link: '/guide/backup' },
                { text: '接管与分流', link: '/guide/routing' },
                { text: '覆写配置', link: '/guide/override' },
                { text: '网络策略与诊断', link: '/guide/security' }
              ]
            },
            {
              text: '帮助',
              items: [
                { text: '常见问题', link: '/guide/faq' },
                { text: '版本更新', link: '/guide/changelog' },
                { text: '隐私与网络诊断', link: '/guide/privacy' },
                { text: '关于与开源', link: '/guide/about' }
              ]
            }
          ]
        },
        socialLinks: [{ icon: 'github', link: GITHUB_REPO }],
        outline: { level: [2, 3], label: '本页内容' },
        docFooter: { prev: '上一页', next: '下一页' },
        notFound: {
          title: '页面不存在',
          quote: '请检查地址，或返回首页查找文档。',
          linkLabel: '返回首页',
          linkText: '返回首页'
        },
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        langMenuLabel: '切换语言',
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        search: {
          provider: 'local',
          options: {
            disableQueryPersistence: true,
            translations: {
              button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
              modal: {
                noResultsText: '没有找到结果',
                resetButtonTitle: '清除查询条件',
                displayDetails: '显示详细列表',
                footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
              }
            }
          }
        }
      }
    },

    en: {
      label: 'English',
      lang: 'en-US',
      title: 'PP Clash',
      description:
        'An open-source mihomo client for configuration management, connection status, traffic routing and encrypted WebDAV backups on macOS, Windows, Linux and Android.',
      themeConfig: {
        nav: [
          { text: 'Docs', link: '/en/guide/introduction', activeMatch: '/en/guide/' },
          { text: 'Download', link: '/en/download', activeMatch: '/en/download' }
        ],
        sidebar: {
          '/en/guide/': [
            {
              text: 'Get started',
              items: [
                { text: 'Introduction', link: '/en/guide/introduction' },
                { text: 'Download & Install', link: '/en/guide/install' },
                { text: 'App Updates', link: '/en/guide/update' },
                { text: 'Quick Start', link: '/en/guide/quick-start' }
              ]
            },
            {
              text: 'Usage',
              items: [
                { text: 'Android Guide', link: '/en/guide/android' },
                { text: 'Subscriptions & Groups', link: '/en/guide/subscription' },
                { text: 'Sub-Store Collections', link: '/en/guide/sub-store' },
                { text: 'Backup & Restore', link: '/en/guide/backup' },
                { text: 'Takeover & Routing', link: '/en/guide/routing' },
                { text: 'Overrides', link: '/en/guide/override' },
                { text: 'Network Policy & Checks', link: '/en/guide/security' }
              ]
            },
            {
              text: 'Help',
              items: [
                { text: 'FAQ', link: '/en/guide/faq' },
                { text: 'Release Notes', link: '/en/guide/changelog' },
                { text: 'Privacy & Diagnostics', link: '/en/guide/privacy' },
                { text: 'About & Open Source', link: '/en/guide/about' }
              ]
            }
          ]
        },
        socialLinks: [{ icon: 'github', link: GITHUB_REPO }],
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous', next: 'Next' },
        notFound: {
          title: 'Page not found',
          quote: 'Check the address or return to the homepage to find the documentation.',
          linkLabel: 'Go to homepage',
          linkText: 'Go to homepage'
        },
        darkModeSwitchLabel: 'Appearance',
        lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme',
        search: {
          provider: 'local',
          options: {
            disableQueryPersistence: true,
            translations: {
              button: { buttonText: 'Search docs', buttonAriaLabel: 'Search docs' },
              modal: {
                noResultsText: 'No results found',
                resetButtonTitle: 'Clear search query',
                displayDetails: 'Show detailed list',
                footer: { selectText: 'Select', navigateText: 'Navigate', closeText: 'Close' }
              }
            }
          }
        }
      }
    }
  }
})
