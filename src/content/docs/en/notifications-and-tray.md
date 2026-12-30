---
title: Get notifications
lede: Know when mail arrives, without keeping the window open.
description: Get new mail alerts while Komorebi is in the tray. Check what to do if the taskbar flashes but you see no banner or hear no sound.
---

1. Open **Settings > General**.
2. Check that **Notifications for new mail** is on. It starts on, as does **Show the sender and subject**. Turn off the second switch to hide message details on a shared screen.
3. Under **Banner and sound**, choose **Test notification**. Komorebi asks Windows to show a sample alert without sending or receiving mail.
4. To keep checking for mail after you close the window, turn on **Keep running in the notification area**. This option starts off.

The tray icon shows a small dot while you have unread mail. Choose **Quit** from its menu to stop checking for mail.

<details>
<summary>The taskbar flashes but there’s no banner or sound</summary>

**Flash the taskbar button** starts off and works independently of notifications. If you don’t see **Test notification**, [update Komorebi](/docs/updates). Version 1.1.3 fixes missed alerts when another account is still syncing for the first time and on some IMAP servers.

1. Right-click Komorebi in the tray. Make sure **Pause notifications** is unchecked. This setting survives a restart.
2. In Komorebi, open **Settings > Accounts**, choose the account and turn on **Notifications for this account**.
3. Check [Windows notification settings](https://support.microsoft.com/en-us/windows/experience/notifications-and-do-not-disturb-in-windows). On Windows 11, open **Settings > System > Notifications** and check **Do not disturb**. On Windows 10, check **Notifications & actions** and **Focus assist** under **System**. If Komorebi appears in the list of apps, check its banner and sound options.

If Windows accepts the test but you see no banner or hear no sound, check the Windows settings above. If Komorebi can’t send the test to Windows, restart Komorebi and try again.

If the sample works but new mail stays silent, wait for the account’s first sync to finish and minimise Komorebi. Send a message from another account and leave it unread in the Inbox. A [rule](/docs/rules) that files it or marks it as read can keep it silent.

</details>

<details>
<summary>More options</summary>

- To silence one account, turn off **Notifications for this account** in **Settings > Accounts**.
- **Start with Windows** starts Komorebi in the notification area when you sign in. It writes one value, `Komorebi`, under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, and removes it when you turn it off.

</details>

Komorebi creates notifications on this PC. It skips each account’s initial download and stays quiet while you’re using the mail window.
