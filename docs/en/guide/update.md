# App Updates

The update window shows full release notes, download progress, speed and SHA-256 verification status. Packages come from GitHub Releases, and you confirm installation after downloading.

These steps apply to the update interface introduced in v0.2.5 and retained in v0.2.6. If an older version has different controls, follow [Download & Install](/en/guide/install) to update manually.

## Check for a release

- **Desktop:** open **Settings → App updates** (应用更新) and choose **Check for updates** (检查更新), or click the version at the bottom of the sidebar.
- **Android:** open **More → Settings → App updates**, choose **Check for updates**, then open the new version's entry to see details.

Both platforms enable **Check on launch** (启动时检查更新) by default; you can turn it off in Settings. New releases trigger a notice, not automatic installation. This control is separate from automatic network diagnostics; see [Privacy & Network Diagnostics](/en/guide/privacy).

## Download and install

1. Open the update window and check the target version, release date and release notes.
2. Choose **Download update** (下载更新) to see progress, speed and downloaded size. Desktop packages match the machine's processor architecture; Android uses the matching APK.
3. Wait for SHA-256 verification after the download finishes. When the package is ready, choose **Open installer** (打开安装器).
4. Follow the system installer or package instructions, then reopen PP Clash and check the version, subscription and selected nodes.

While the app is running, collapsing the window does not stop downloads or verification. Reopen it from the sidebar's update status or version on desktop, or from the page header's update status or Settings on Android.

Opening the installer hands the package to the system; it does not mean the update is installed. Choose **Install later** (稍后安装) if you want to continue when ready.

## If downloading or installation fails

| What you see | What to do |
| --- | --- |
| Update check failed | Check access to GitHub Releases, then try again |
| Download or verification failed | Choose **Download again** (重新下载); do not install a file that failed verification |
| Missing valid checksum information | The app will not start the download; check the package and `SHA256SUMS` on the release page |
| Cannot open installer | Choose **Retry installation** (重试安装) to reopen the verified package |
| Installer reported as opened, but no window appears | Check system windows and prompts, then choose **Open installer again** (再次打开安装器) |

For manual downloads, [verify the file](/en/guide/install#verify-download) against `SHA256SUMS` from the same release. macOS may still require permission under **System Settings → Privacy & Security** on first launch. Quit PP Clash before a manual Windows update.

## Android in-place upgrades

Install an APK with the same official signature and architecture over the existing app to retain subscriptions and settings. If signatures conflict, check the original installation source before uninstalling and losing data.

An official v0.2.4 → v0.2.5 upgrade passed through the real app entry and system installer in the x86_64 emulator, retaining subscriptions and settings. This result applies to those versions and that environment, not to v0.2.6 upgrade validation. Follow the system prompts during installation.

Before an important migration, create a [WebDAV encrypted backup](/en/guide/backup) and confirm it uploaded successfully.

## Related guides

- [v0.2.6 release notes](/en/guide/changelog)
- [Android Guide](/en/guide/android)
- [Download & Install](/en/guide/install)
