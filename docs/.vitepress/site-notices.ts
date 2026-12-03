import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { Plugin } from 'vite'

// 从实际构建图收集依赖许可，随静态产物分发，不把本机绝对路径写入产物。
export function siteNotices(): Plugin {
  let ssr = false
  let base = '/'
  return {
    name: 'ppclash-site-notices',
    configResolved(config) {
      ssr = Boolean(config.build.ssr)
      base = config.base
    },
    configureServer(server) {
      const file = new URL('./dist/licenses/website-notices.txt', import.meta.url)
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0]
        if (path !== `${base}licenses/website-notices.txt` && path !== '/licenses/website-notices.txt') return next()
        res.setHeader('Content-Type', 'text/plain; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        if (!existsSync(file)) {
          res.statusCode = 503
          res.end('Run npm run build to generate the current third-party notices.')
          return
        }
        res.end(readFileSync(file))
      })
    },
    generateBundle() {
      if (ssr) return
      const packages = new Map<string, string>()
      for (const id of this.getModuleIds()) {
        if (!id.includes('/node_modules/') || id.startsWith('\0')) continue
        let dir = dirname(id.split('?')[0])
        while (dir.includes('/node_modules/')) {
          const manifest = join(dir, 'package.json')
          if (existsSync(manifest)) {
            const pkg = JSON.parse(readFileSync(manifest, 'utf8'))
            if (pkg.name && pkg.version) {
              const files = readdirSync(dir, { withFileTypes: true })
                .filter(file => file.isFile() && /^(licen[cs]e|copying|notice)([.-].*)?$/i.test(file.name))
                .map(file => file.name).sort()
              // 此 npm 包遗漏许可文件；保留该确切版本上游仓库的原文。
              const upstreamLicense = pkg.name === '@docsearch/css' && pkg.version === '3.8.2'
                ? readFileSync(new URL('../public/licenses/docsearch-3.8.2-LICENSE.txt', import.meta.url), 'utf8')
                : null
              if (!files.length && !upstreamLicense) this.error(`Missing license text for ${pkg.name}@${pkg.version}`)
              packages.set(`${pkg.name}@${pkg.version}`, [
                `${pkg.name}@${pkg.version} — ${typeof pkg.license === 'string' ? pkg.license : 'See license text'}`,
                ...files.map(name => `${name}\n${readFileSync(join(dir, name), 'utf8')}`),
                ...(upstreamLicense ? [`Source: https://github.com/algolia/docsearch/blob/v3.8.2/LICENSE\n\n${upstreamLicense}`] : [])
              ].join('\n\n'))
              break
            }
          }
          dir = dirname(dir)
        }
      }
      const font = readFileSync(new URL('../public/fonts/OFL-Manrope.txt', import.meta.url), 'utf8')
      const source = [
        'PP Clash website — third-party notices',
        'Generated from packages in the website client build graph. Some packages include build-time code. These licenses apply to the identified third-party works, not to the website author’s original work or the PP Clash application.',
        ...[...packages].sort(([a], [b]) => a.localeCompare(b)).map(([, notice]) => notice),
        `Manrope — SIL Open Font License 1.1\n\n${font}`
      ].join('\n\n----------------------------------------\n\n')
      this.emitFile({ type: 'asset', fileName: 'licenses/website-notices.txt', source })
    }
  }
}
