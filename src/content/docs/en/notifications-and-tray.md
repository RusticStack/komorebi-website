---
title: Get notifications
lede: Know when mail arrives, without keeping the window open.
description: Get new mail alerts while Komorebi is in the tray. Check what to do if the taskbar flashes but you see no banner or hear no sound.
---

1. Open **Settings > General**.
2. Turn on **Notifications for new mail**.
3. Turn on **Keep running in the notification area**, so closing the window keeps mail arriving.

The tray icon shows a small dot while you have unread mail. Choose **Quit** from its menu to stop checking for mail.

<details>
<summary>The taskbar flashes but there’s no banner or sound</summary>

**Flash the taskbar button** works independently of notifications.

1. Right-click Komorebi in the tray. Make sure **Pause notifications** is unchecked. This setting survives a restart.
2. In Komorebi, open **Settings > Accounts**, choose the account and turn on **Notifications for this account**.
3. Check [Windows notification settings](https://support.microsoft.com/en-us/windows/experience/notifications-and-do-not-disturb-in-windows). On Windows 11, open **Settings > System > Notifications** and check **Do not disturb**. On Windows 10, check **Notifications & actions** and **Focus assist** under **System**. If Komorebi appears in the list of apps, check its banner and sound options.

To test, wait for the first sync to finish and minimise Komorebi. Send a new message from another account. Leave it unread in the Inbox. A [rule](/docs/rules) that files it or marks it as read can keep it silent.

**Using 1.1.2?** An inbox waiting for its first sync can block alerts for other accounts. With some IMAP servers, alerts can stay silent even after mail arrives. See [the fix for missing notifications](https://github.com/RusticStack/komorebi/pull/2).

</details>

<details>
<summary>More options</summary>

- Turn off **Show the sender and subject** to hide message details on a shared screen.
- **Start with Windows** starts Komorebi in the notification area when you sign in. It writes one value, `Komorebi`, under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, and removes it when you turn it off.

</details>

Komorebi creates notifications on this PC. It stays quiet during a new account’s first download and while you’re using the mail window.
