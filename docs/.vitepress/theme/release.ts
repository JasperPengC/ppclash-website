import { GITHUB_REPO } from '../repo'

export interface ReleaseAsset {
  name: string
  size: number
  url: string
}

export interface ReleaseInfo {
  tag: string
  publishedAt: string
  url: string
  assets: ReleaseAsset[]
}

export type Platform = 'macos' | 'windows' | 'linux' | 'android'

export interface Installer extends ReleaseAsset {
  platform: Platform
  arch: string
  ext: string
}

export const RELEASE_API =
  GITHUB_REPO.replace('https://github.com/', 'https://api.github.com/repos/') + '/releases/latest'

function isTrustedRelease(value: any): value is ReleaseInfo {
  return value && typeof value.tag === 'string' && /^v\d+\.\d+\.\d+$/.test(value.tag) &&
    typeof value.publishedAt === 'string' && Number.isFinite(Date.parse(value.publishedAt)) &&
    value.url === `${GITHUB_REPO}/releases/tag/${value.tag}` &&
    Array.isArray(value.assets) && value.assets.every((asset: any) =>
      asset && typeof asset.name === 'string' && /^[A-Za-z0-9][A-Za-z0-9_.-]*$/.test(asset.name) &&
      Number.isSafeInteger(asset.size) && asset.size >= 0 &&
      asset.url === `${GITHUB_REPO}/releases/download/${value.tag}/${asset.name}`)
}

export function slimRelease(raw: any): ReleaseInfo | null {
  if (!raw || raw.draft || raw.prerelease || !Array.isArray(raw.assets)) return null
  const value = {
    tag: raw.tag_name,
    publishedAt: raw.published_at,
    url: raw.html_url,
    assets: raw.assets.map((a: any) => ({
      name: a?.name,
      size: a?.size,
      url: a?.browser_download_url
    }))
  }
  return isTrustedRelease(value) ? value : null
}

export async function fetchLatestRelease(fetcher: typeof fetch = fetch): Promise<ReleaseInfo> {
  const response = await fetcher(RELEASE_API, {
    headers: { Accept: 'application/vnd.github+json' },
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(10000)
  })
  if (!response.ok) throw new Error('Release request failed')
  const release = slimRelease(await response.json())
  if (!release) throw new Error('Invalid release data')
  return release
}

// 安装包命名：PP_Clash-<版本>-<平台>-<架构>[-setup].<扩展名>
const INSTALLER = /^PP_Clash-.+-(macos|windows|linux)-([a-z0-9_]+?)(?:-setup)?\.(dmg|exe|deb|rpm|AppImage)$/
const ANDROID_INSTALLER = /^ppclash-android-(arm64-v8a|x86_64)-v\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?\.apk$/

export function parseInstaller(asset: ReleaseAsset, tag?: string): Installer | null {
  if (tag && !asset.name.startsWith(`PP_Clash-${tag.slice(1)}-`) &&
      !asset.name.endsWith(`-${tag}.apk`)) return null
  const android = ANDROID_INSTALLER.exec(asset.name)
  if (android) return { ...asset, platform: 'android', arch: android[1], ext: 'apk' }
  const m = INSTALLER.exec(asset.name)
  if (!m) return null
  return { ...asset, platform: m[1] as Platform, arch: m[2], ext: m[3] }
}

// 验证结论只适用于记录对应的版本，不能随最新下载链接自动沿用。
const VERIFICATION: Record<string, Record<string, [string, string]>> = {
  'v0.2.5': {
    'macos-x86_64': ['应用启动检查通过', 'App launch checked'],
    'windows-amd64': ['Sub-Store 服务已检查 · 界面待验收', 'Sub-Store checked; UI pending'],
    'android-arm64-v8a': ['Android 13 真机专项验证', 'Targeted Android 13 device checks'],
    'android-x86_64': ['Android 15 模拟器验证', 'Verified in an Android 15 emulator'],
    'linux-amd64': ['启动与服务检查通过', 'Launch & service checks passed'],
    'linux-arm64': ['QEMU 服务检查 · 未实机测试', 'Service checks in QEMU; no hardware test']
  }
}

export function getInstallerVerification(tag: string, platform: Platform, arch: string): [string, string] | null {
  return VERIFICATION[tag]?.[`${platform}-${arch}`] ?? null
}

export interface ReleaseMaterial extends ReleaseAsset {
  kind: 'source' | 'manifest' | 'licenses'
}

export function getReleaseMaterials(release: ReleaseInfo | null): ReleaseMaterial[] {
  if (!release) return []
  const prefix = `PP_Clash-${release.tag.replace(/^v/, '')}-`
  const suffixes = [
    ['source', 'corresponding-source.tar.gz'],
    ['manifest', 'source-manifest.json'],
    ['licenses', 'licenses.zip']
  ] as const
  return suffixes.flatMap(([kind, suffix]) => {
    const asset = release.assets.find(a => a.name === prefix + suffix)
    return asset ? [{ ...asset, kind }] : []
  })
}

export function detectPlatform(ua: string, maxTouchPoints = 0): Platform | null {
  if (/Android/i.test(ua)) return 'android'
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && maxTouchPoints > 1)) return null
  return /Mac/i.test(ua) ? 'macos' : /Win/i.test(ua) ? 'windows' : /Linux|X11/i.test(ua) ? 'linux' : null
}

// 新构建不应被旧缓存或滞后的接口响应降级。
export function preferRelease(current: ReleaseInfo | null, candidate: ReleaseInfo): ReleaseInfo {
  if (!current) return candidate
  return Date.parse(candidate.publishedAt) >= Date.parse(current.publishedAt) ? candidate : current
}

export function getCachedRelease(raw: string | null, built: ReleaseInfo | null, now = Date.now()): ReleaseInfo | null {
  if (!raw) return null
  try {
    const { at, value } = JSON.parse(raw)
    if (typeof at !== 'number' || now - at < 0 || now - at >= 30 * 60 * 1000 ||
        !isTrustedRelease(value)) return null
    return preferRelease(built, value) === value ? value : null
  } catch {
    return null
  }
}
