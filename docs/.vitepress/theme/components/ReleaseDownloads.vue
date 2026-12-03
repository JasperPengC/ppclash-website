<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as built } from '../releases.data'
import { GITHUB_RELEASES } from '../../repo'
import {
  detectPlatform,
  fetchLatestRelease,
  getCachedRelease,
  getInstallerVerification,
  getReleaseMaterials,
  parseInstaller,
  preferRelease,
  type Installer,
  type Platform,
  type ReleaseInfo
} from '../release'

// 先展示构建快照；只有用户点击检查时才从浏览器向 GitHub 发起请求。
const { lang } = useData()
const zh = computed(() => lang.value.startsWith('zh'))

const release = ref<ReleaseInfo | null>(built)
const os = ref<Platform | null>(null)
const checking = ref(false)
const checkState = ref<'idle' | 'success' | 'error'>('idle')

const CACHE_KEY = 'pp-latest-release'

const MATERIAL_NAME = {
  source: ['对应源码', 'Corresponding source'],
  manifest: ['源码清单', 'Source manifest'],
  licenses: ['许可证与署名', 'Licenses & notices']
} as const
const PLATFORMS: Platform[] = ['macos', 'windows', 'linux', 'android']
const PLATFORM_NAME: Record<Platform, string> = { macos: 'macOS', windows: 'Windows', linux: 'Linux', android: 'Android' }
const ARCH_ORDER = ['aarch64', 'arm64-v8a', 'x86_64', 'amd64', 'arm64']
const EXT_ORDER = ['dmg', 'exe', 'deb', 'rpm', 'AppImage', 'apk']

const archName = (platform: Platform, arch: string) => {
  if (platform === 'android' && arch === 'arm64-v8a') return 'ARM64 (arm64-v8a)'
  if (platform === 'android' && arch === 'x86_64') return 'x64 (x86_64)'
  if (platform === 'macos' && arch === 'aarch64') return zh.value ? 'Apple 芯片 (aarch64)' : 'Apple silicon (aarch64)'
  if (platform === 'macos' && arch === 'x86_64') return 'Intel (x86_64)'
  if (arch === 'amd64') return 'x64 (amd64)'
  if (arch === 'arm64') return 'ARM64'
  return arch
}

const sizeText = (bytes: number) => (bytes ? `${(bytes / 1048576).toFixed(1)} MB` : '')

const groups = computed(() => {
  const installers = (release.value?.assets ?? [])
    .map(asset => parseInstaller(asset, release.value?.tag))
    .filter((a): a is Installer => a !== null)
  const order = os.value ? [os.value, ...PLATFORMS.filter((p) => p !== os.value)] : PLATFORMS
  return order
    .map((platform) => {
      const mine = installers.filter((a) => a.platform === platform)
      const archs = [...new Set(mine.map((a) => a.arch))].sort(
        (a, b) => ARCH_ORDER.indexOf(a) - ARCH_ORDER.indexOf(b)
      )
      return {
        platform,
        rows: archs.map((arch) => ({
          arch,
          verification: getInstallerVerification(release.value?.tag ?? '', platform, arch),
          files: mine
            .filter((a) => a.arch === arch)
            .sort((a, b) => EXT_ORDER.indexOf(a.ext) - EXT_ORDER.indexOf(b.ext))
        }))
      }
    })
    .filter((g) => g.rows.length)
})

const checksum = computed(() => release.value?.assets.find((a) => a.name === 'SHA256SUMS'))
const materials = computed(() => getReleaseMaterials(release.value))

const date = computed(() => {
  const at = release.value?.publishedAt
  if (!at) return ''
  return new Date(at).toLocaleDateString(zh.value ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC'
  })
})

onMounted(() => {
  os.value = detectPlatform(navigator.userAgent, navigator.maxTouchPoints)

  try {
    const cached = getCachedRelease(sessionStorage.getItem(CACHE_KEY), built)
    if (cached) {
      release.value = cached
    }
  } catch {
    // 缓存不可读或损坏时保留构建快照。
  }
})

async function checkLatest() {
  if (checking.value) return
  checking.value = true
  checkState.value = 'idle'
  try {
    const fresh = await fetchLatestRelease()
    release.value = preferRelease(release.value, fresh)
    checkState.value = 'success'
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), value: release.value }))
    } catch { /* 禁用存储时仍可使用这次检查结果。 */ }
  } catch {
    checkState.value = 'error'
  } finally {
    checking.value = false
  }
}
</script>

<template>
  <div class="pp-dl">
    <div class="pp-dl-check">
      <p>{{ zh ? '列表显示站点更新时保存的版本，或你在当前标签页检查到的版本。点击下方按钮会向 GitHub 发送请求 IP 和浏览器请求信息，不发送搜索词或配置。' : 'The list shows the release saved with the website or checked in this tab. The button below contacts GitHub with your request IP and browser request information. It sends no search terms or configurations.' }} <a :href="withBase(zh ? '/guide/privacy.html#website' : '/en/guide/privacy.html#website')">{{ zh ? '官网隐私说明' : 'Website privacy' }}</a></p>
      <button type="button" class="pp-dl-refresh" :disabled="checking" @click="checkLatest">{{ checking ? (zh ? '正在检查…' : 'Checking…') : (zh ? '向 GitHub 检查最新版本' : 'Check latest on GitHub') }}</button>
      <p v-if="checkState !== 'idle'" role="status">{{ checkState === 'success' ? (zh ? '检查完成，已显示当前可获取的最新版本。' : 'Checked. Showing the newest available release.') : (zh ? '未能完成检查，仍显示原列表。可稍后重试，或打开下方 GitHub 发布页。' : 'Could not complete the check. The previous list remains available. Retry later or open the GitHub release page below.') }}</p>
    </div>
    <template v-if="release && groups.length">
      <div class="pp-dl-meta">
        <strong>{{ release.tag }}</strong>
        <span v-if="date">{{ zh ? '发布于' : 'Released' }} {{ date }}</span>
        <a :href="release.url" target="_blank" rel="noopener">{{ zh ? '发布说明' : 'Release notes' }}</a>
        <a v-if="checksum" :href="checksum.url">SHA256SUMS</a>
      </div>
      <div v-for="g in groups" :id="`download-${g.platform}`" :key="g.platform" class="pp-dl-group" :class="{ current: g.platform === os }">
        <div class="pp-dl-platform">
          {{ PLATFORM_NAME[g.platform] }}
          <span v-if="g.platform === os" class="pp-dl-here">{{ zh ? '当前系统' : 'Your system' }}</span>
        </div>
        <p v-if="g.platform === 'android'" class="pp-dl-note">
          {{ zh ? 'Android 7.0+ · 仅限 64 位设备；多数手机选择 ARM64 APK。' : 'Android 7.0+ · 64-bit devices only; most phones use the ARM64 APK.' }}
          <a :href="withBase(zh ? '/guide/android.html' : '/en/guide/android.html')">{{ zh ? '安装与升级说明' : 'Install & upgrade guide' }}</a>
        </p>
        <div v-for="row in g.rows" :key="row.arch" class="pp-dl-row">
          <div class="pp-dl-arch">
            <strong>{{ archName(g.platform, row.arch) }}</strong>
            <span class="pp-dl-status" :class="{ ok: row.verification }">
              {{ row.verification ? row.verification[zh ? 0 : 1] : zh ? '本版暂无运行验证记录' : 'No runtime checks recorded for this release' }}
            </span>
          </div>
          <div class="pp-dl-files">
            <a v-for="f in row.files" :key="f.name" class="pp-dl-btn" :href="f.url" :title="f.name">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 5-5m-5 5-5-5M4 21h16" /></svg>
              .{{ f.ext }}
              <small>{{ sizeText(f.size) }}</small>
            </a>
          </div>
        </div>
      </div>
    </template>

    <template v-else>
      <div class="pp-dl-meta">
        <span>{{ zh ? '暂时无法读取最新版本，请前往 GitHub Releases 按下表命名选择安装包：' : 'Could not load the latest release. Pick an installer on GitHub Releases using the naming below:' }}</span>
        <a :href="GITHUB_RELEASES" target="_blank" rel="noopener">GitHub Releases</a>
      </div>
      <div class="pp-dl-group">
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>macOS · Intel (x86_64)</strong></div><code>PP_Clash-&lt;version&gt;-macos-x86_64.dmg</code></div>
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>macOS · {{ zh ? 'Apple 芯片' : 'Apple silicon' }} (aarch64)</strong></div><code>PP_Clash-&lt;version&gt;-macos-aarch64.dmg</code></div>
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>Windows · x64 (amd64)</strong></div><code>PP_Clash-&lt;version&gt;-windows-amd64-setup.exe</code></div>
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>Windows · ARM64</strong></div><code>PP_Clash-&lt;version&gt;-windows-arm64-setup.exe</code></div>
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>Linux · x64 / ARM64</strong></div><code>.deb / .rpm / .AppImage</code></div>
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>Android · ARM64</strong></div><code>ppclash-android-arm64-v8a-v&lt;version&gt;.apk</code></div>
        <div class="pp-dl-row"><div class="pp-dl-arch"><strong>Android · x64</strong></div><code>ppclash-android-x86_64-v&lt;version&gt;.apk</code></div>
      </div>
    </template>
    <section id="release-materials" class="pp-dl-group">
      <div class="pp-dl-platform">{{ zh ? '源码与许可材料' : 'Source & license materials' }}</div>
      <p v-if="materials.length" class="pp-dl-note">
        {{ zh ? '与上方安装包对应，可用同一份 SHA256SUMS 校验。' : 'For the installers above; verify with the same SHA256SUMS.' }}
        <a :href="withBase(zh ? '/guide/about.html#source-materials' : '/en/guide/about.html#source-materials')">{{ zh ? '内容与重建说明' : 'Contents & rebuild guide' }}</a>
      </p>
      <p v-else class="pp-dl-note">
        {{ zh ? '当前列表中没有源码与许可附件，可前往发布页查看。' : 'No source or license attachments are available in this list. Check the release page.' }}
        <a :href="release?.url ?? GITHUB_RELEASES" target="_blank" rel="noopener">GitHub Releases</a>
      </p>
      <div v-for="material in materials" :key="material.kind" class="pp-dl-row">
        <div class="pp-dl-arch"><strong>{{ MATERIAL_NAME[material.kind][zh ? 0 : 1] }}</strong></div>
        <div class="pp-dl-files">
          <a class="pp-dl-btn" :href="material.url" :title="material.name">
            {{ zh ? '下载' : 'Download' }} <small>{{ sizeText(material.size) }}</small>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
