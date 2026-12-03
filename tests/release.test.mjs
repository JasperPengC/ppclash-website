import assert from 'node:assert/strict'
import { test } from 'node:test'
import { build } from 'esbuild'

const { outputFiles } = await build({
  entryPoints: [new URL('../docs/.vitepress/theme/release.ts', import.meta.url).pathname],
  bundle: true, write: false, format: 'esm', platform: 'node'
})
const release = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`)
const asset = (name) => ({ name, size: 43841697, url: `https://example.com/${name}` })
const repo = 'https://github.com/JasperPengC/pp-clash'
const snapshot = (tag, publishedAt) => ({ tag, publishedAt, url: `${repo}/releases/tag/${tag}`, assets: [{ name: 'SHA256SUMS', size: 80, url: `${repo}/releases/download/${tag}/SHA256SUMS` }] })
const old = snapshot('v0.2.2', '2026-11-18T00:00:00Z')
const current = snapshot('v0.2.3', '2026-11-20T15:32:39Z')
const next = snapshot('v0.2.4', '2026-11-21T00:00:00Z')
const now = Date.parse('2026-11-21T01:00:00Z')
const cache = (value, at = now) => JSON.stringify({ at, value })

test('parses both Android APK architectures and preserves download metadata', () => {
  for (const arch of ['arm64-v8a', 'x86_64']) {
    const input = asset(`ppclash-android-${arch}-v0.2.3.apk`)
    assert.deepEqual(release.parseInstaller(input), { ...input, platform: 'android', arch, ext: 'apk' })
  }
})

test('keeps desktop installers compatible', () => {
  for (const [platform, arch, suffix, ext] of [
    ['macos', 'aarch64', '', 'dmg'], ['macos', 'x86_64', '', 'dmg'],
    ['windows', 'amd64', '-setup', 'exe'], ['windows', 'arm64', '-setup', 'exe'],
    ...['amd64', 'arm64'].flatMap(arch => ['deb', 'rpm', 'AppImage'].map(ext => ['linux', arch, '', ext]))
  ]) {
    const input = asset(`PP_Clash-0.2.3-${platform}-${arch}${suffix}.${ext}`)
    assert.deepEqual(release.parseInstaller(input), { ...input, platform, arch, ext })
  }
})

test('excludes AAB, checksums and unsupported Android architectures', () => {
  for (const name of ['ppclash-android-v0.2.3.aab', 'SHA256SUMS', 'source.zip', 'ppclash-android-armeabi-v7a-v0.2.3.apk']) {
    assert.equal(release.parseInstaller(asset(name)), null)
  }
})

test('recognizes Android before Linux and does not recommend desktop installers on iOS', () => {
  assert.equal(release.detectPlatform('Mozilla/5.0 (Linux; Android 13; Pixel 7)'), 'android')
  assert.equal(release.detectPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'), null)
  assert.equal(release.detectPlatform('Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)'), null)
  assert.equal(release.detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)', 5), null)
  assert.equal(release.detectPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)'), 'macos')
  assert.equal(release.detectPlatform('Mozilla/5.0 (Windows NT 10.0; Win64; x64)'), 'windows')
  assert.equal(release.detectPlatform('Mozilla/5.0 (X11; Linux x86_64)'), 'linux')
})

test('old browser cache cannot override a newer build snapshot', () => {
  assert.equal(release.getCachedRelease(cache(old), current, now), null)
})

test('accepts a recent cache of the same or newer release, including when offline build has no snapshot', () => {
  assert.deepEqual(release.getCachedRelease(cache(current), current, now), current)
  assert.deepEqual(release.getCachedRelease(cache(next), current, now), next)
  assert.deepEqual(release.getCachedRelease(cache(current), null, now), current)
})

test('expired, future-dated, malformed or incomplete cache falls back to refresh', () => {
  for (const input of [null, 'invalid json', '{}', cache(current, now - 1800000), cache(current, now + 1), cache({ tag: 'v0.2.3', assets: [] }), cache({ ...current, assets: [null] }), cache({ ...current, publishedAt: 'invalid' })]) {
    assert.equal(release.getCachedRelease(input, current, now), null)
  }
})

test('refresh cannot downgrade the rendered release', () => {
  assert.equal(release.preferRelease(current, old), current)
  assert.equal(release.preferRelease(current, next), next)
  assert.equal(release.preferRelease(null, current), current)
})

test('does not carry runtime verification from an older release into current downloads', () => {
  const checked = release.getInstallerVerification('v0.2.5', 'macos', 'x86_64')
  assert.ok(checked)
  for (const tag of ['v0.2.6', 'v0.2.7', 'v0.2.5-rc.1', '']) {
    assert.equal(release.getInstallerVerification(tag, 'macos', 'x86_64'), null)
  }
  assert.equal(release.getInstallerVerification('v0.2.5', 'windows', 'arm64'), null)
})

test('selects source and license downloads only from the displayed release assets', () => {
  const input = {
    ...snapshot('v0.2.6', '2026-12-02T12:02:56Z'),
    assets: [
      asset('PP_Clash-0.2.5-corresponding-source.tar.gz'),
      asset('PP_Clash-0.2.6-licenses.zip'),
      asset('ppclash-android-v0.2.6.aab'),
      asset('PP_Clash-0.2.6-source-manifest.json'),
      asset('PP_Clash-0.2.6-corresponding-source.tar.gz'),
      asset('SHA256SUMS')
    ]
  }
  assert.deepEqual(release.getReleaseMaterials(input).map(m => [m.kind, m.name]), [
    ['source', 'PP_Clash-0.2.6-corresponding-source.tar.gz'],
    ['manifest', 'PP_Clash-0.2.6-source-manifest.json'],
    ['licenses', 'PP_Clash-0.2.6-licenses.zip']
  ])
  assert.equal(release.getReleaseMaterials(input)[0].url, 'https://example.com/PP_Clash-0.2.6-corresponding-source.tar.gz')
  for (const material of release.getReleaseMaterials(input)) assert.equal(release.parseInstaller(material), null)
  assert.deepEqual(release.getReleaseMaterials({ ...input, tag: 'v0.2.7' }), [])
  assert.deepEqual(release.getReleaseMaterials(null), [])
})

test('rejects untrusted release links and malformed cached downloads', () => {
  const raw = { tag_name: current.tag, published_at: current.publishedAt, html_url: current.url, assets: current.assets.map(a => ({ name: a.name, size: a.size, browser_download_url: a.url })) }
  assert.deepEqual(release.slimRelease(raw), current)
  for (const url of ['javascript:alert(1)', 'https://github.com.evil.example/release', 'https://github.com/other/project/releases/tag/v0.2.3', `${current.url}?token=secret`]) {
    assert.equal(release.slimRelease({ ...raw, html_url: url }), null)
    assert.equal(release.getCachedRelease(cache({ ...current, url }), null, now), null)
  }
  for (const url of ['javascript:alert(1)', 'http://github.com/JasperPengC/pp-clash/releases/download/v0.2.3/SHA256SUMS', `${repo}/releases/download/v0.2.2/SHA256SUMS`]) {
    assert.equal(release.slimRelease({ ...raw, assets: [{ ...raw.assets[0], browser_download_url: url }] }), null)
    assert.equal(release.getCachedRelease(cache({ ...current, assets: [{ ...current.assets[0], url }] }), null, now), null)
  }
  for (const change of [{ published_at: 'invalid' }, { draft: true }, { prerelease: true }, { tag_name: 'v0.2.3-rc.1' }, { assets: [{ ...raw.assets[0], size: -1 }] }]) {
    assert.equal(release.slimRelease({ ...raw, ...change }), null)
  }
})

test('download parsing excludes installers from another version', () => {
  assert.equal(release.parseInstaller(asset('PP_Clash-0.2.5-macos-x86_64.dmg'), 'v0.2.6'), null)
  assert.equal(release.parseInstaller(asset('ppclash-android-arm64-v8a-v0.2.5.apk'), 'v0.2.6'), null)
  assert.ok(release.parseInstaller(asset('PP_Clash-0.2.6-macos-x86_64.dmg'), 'v0.2.6'))
})

test('explicit release checks omit credentials and referrers and reject invalid responses', async () => {
  let called = 0
  const fetcher = async (url, options) => {
    called++
    assert.equal(url, release.RELEASE_API)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.referrerPolicy, 'no-referrer')
    return { ok: true, json: async () => ({ tag_name: current.tag, published_at: current.publishedAt, html_url: current.url, assets: current.assets.map(a => ({ name: a.name, size: a.size, browser_download_url: a.url })) }) }
  }
  assert.deepEqual(await release.fetchLatestRelease(fetcher), current)
  assert.equal(called, 1)
  await assert.rejects(release.fetchLatestRelease(async () => ({ ok: false })))
  await assert.rejects(release.fetchLatestRelease(async () => ({ ok: true, json: async () => ({}) })))
})
