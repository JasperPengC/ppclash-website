# Sub-Store Collections

Since v0.2.4, PP Clash includes the full Sub-Store service on desktop and Android. Combine subscription sources, filter and rename nodes, run processors, then add the result to the app or export a file.

If you already have a usable Clash / mihomo configuration, import it directly in [Subscriptions](/en/guide/subscription). Use Sub-Store when you need to organize multiple sources or change node names.

## Start the service

Open **Sub-Store** from the desktop sidebar, or from **More** on Android. If the backend is stopped, choose **Start backend** (启动后端) and wait for the running status before continuing.

The service runs locally; you do not need a separate Sub-Store server. Subscription URLs and network resources referenced by processors must still be reachable.

## Add sources and collections

1. Add an entry in the source subscription list, enter its name and subscription content, then save it.
2. Add the other sources you want to combine, create a collection and select its sources.
3. Add filtering, renaming or script processors as needed, and set their execution order.
4. Preview the result, check the node names, count and processor output, then save.

To combine subscriptions already in PP Clash, use **Combine subscriptions** (组合订阅) in subscription management. Select at least two sources and enter a collection name. The original subscriptions remain available; refreshing the collection reads its sources again.

Switch to another subscription before editing an app collection that is currently in use.

## Add to the app or export

- **Add to app** (加入应用): generate a subscription from a source or collection, then select it in PP Clash's subscription list.
- **Export** (导出): choose a format, inspect the generated content and save it as a file. Use `ClashMeta` for mihomo in PP Clash.
- **Batch actions** (批量操作): show row checkboxes to act on multiple entries; exit batch mode when finished.

A Sub-Store source and the app's active subscription are separate entries. After adding a result to the app, check which subscription is active in subscription management.

## If processing fails

Read the failing step and reason shown in the interface. Check the source URL, filter conditions and script, then preview again before adding the result to the app.

Archived entries can be restored; permanent deletion cannot be undone. Archiving or deleting a source removes it from collections that reference it. Select it again after restoring the source. An app subscription linked to a deleted source keeps its existing content but can no longer update from that source.

## Scripts and data

Sub-Store processors run in a local Node.js service with file and network access. Only run scripts from sources you trust.

Move sources, collections and processor settings between devices with [WebDAV encrypted backups](/en/guide/backup). The sharing section currently manages local access tokens; it does not provide public subscription URLs.

## Related guides

- [Subscriptions & Groups](/en/guide/subscription)
- [Backup & Restore](/en/guide/backup)
- [v0.2.6 release notes](/en/guide/changelog)
