# Backup & Restore

Since v0.2.4, PP Clash supports encrypting subscriptions, node selections, overrides and Sub-Store data and uploading them to your own WebDAV server. Both desktop and Android can create backups, browse history and preview content before restoring.

Backups do not provide live sync. Another device must read a backup and confirm a restore before applying its data.

## Configure WebDAV

On desktop, open **Settings → Backup & Restore**. On Android, open **Settings → Backup & Restore → WebDAV cloud backup** (WebDAV 云备份).

| Field | What to enter |
| --- | --- |
| Server URL | Your WebDAV endpoint, such as `https://cloud.example/dav/` |
| Backup directory | The directory for PP Clash backups on that server |
| Username / server password | Login credentials for your WebDAV service |
| Backup passphrase | A separate passphrase to encrypt backups; the original is required to restore |
| Device name | A name to identify this device in backup history |
| Automatic backups | Off, daily or weekly |
| Retention | Keep 1–100 backups; automatic cleanup only removes this device's older backups |

Choose **Test connection** (测试连接), then **Save settings** (保存设置). A successful connection test does not save the draft. Save before backing up or opening history. A missing directory can be created with the first backup; check the message shown in the interface.

**The server password and backup passphrase have different purposes.** One logs into the server; the other decrypts data. Keep the backup passphrase safe. After changing it, older backups still require the passphrase used to create them.

Android protects saved credentials with Keystore. If the interface reports an unavailable credential store, check the relevant system service and retry.

## Create and browse backups

1. Save the WebDAV settings, then choose **Back up now** (立即备份).
2. Wait for encryption and upload to finish, then check the latest backup time and result.
3. Open **Backup history** (备份历史) to find backups by device and date.

Automatic backups use the saved schedule; the page shows the plan and latest result. Android background execution depends on system scheduling. Waking a task after the system kills the process still needs verification, so make a manual backup and confirm upload before an important migration.

## Restore on another device

1. Configure the same WebDAV server and backup directory on the target device, then save.
2. Open backup history, find the source device's backup and choose **Restore** (恢复).
3. Enter **the passphrase used to create that backup**, then choose **Decrypt and preview** (解密并预览).
4. Check the source device and the counts of subscriptions, collections and Sub-Store entries before choosing **Confirm restore** (确认恢复).

A restore replaces subscriptions, node selections, overrides and Sub-Store content. Connection and appearance settings stay specific to the target device. PP Clash stops the core and keeps a local backup of the current data before restoring, then reloads the app.

After restoring, check the active subscription, selected nodes and capture method. Desktop and Android continue to use their own System Proxy / TUN or VPN connection methods.

## Common issues

- **The connection test passes, but actions are unavailable:** save the current settings first. Unsaved changes block backups and history.
- **Another device's backups are missing:** check that the server, account and backup directory match.
- **Decryption fails:** use the passphrase from when that backup was created, not the WebDAV server password.
- **Upload succeeds but cleanup fails:** check that the new backup appears in history, then inspect permission to delete older backups.
- **Deleting a backup:** choose Delete in history and confirm. Deleting a remote backup cannot be undone.

## Related guides

- [Sub-Store Collections](/en/guide/sub-store)
- [Android Guide](/en/guide/android)
- [FAQ](/en/guide/faq)
