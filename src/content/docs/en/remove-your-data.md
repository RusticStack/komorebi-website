---
title: Remove your data
lede: Clear local data before you uninstall. Mail on your servers stays there.
description: Remove Komorebi's local background picture, saved passwords, mail cache and settings before you uninstall or hand the PC on.
---

> **Keep a copy of unsent mail outside Komorebi first.** You will lose local drafts and messages waiting in the Outbox.

1. If you chose a background picture, use **Settings > Appearance > Reset appearance** to delete the local copy (`cache.appearance\background.png`).
2. Open **Settings > Privacy**.
3. Press **Remove all data** and confirm.

Komorebi removes saved passwords from Windows Credential Manager for each account in the cache. It then closes and removes the cache, settings and logs. You can now uninstall it in **Windows Settings > Apps**. Uninstalling alone leaves saved passwords in place.

<details>
<summary>If anything remains</summary>

If a password cannot be deleted, Komorebi stops before removing any files. Passwords already deleted stay deleted. Try again. If a damaged cache left passwords for accounts no longer listed, remove those entries in Credential Manager. Komorebi lists any files it cannot delete so you can remove them yourself.

</details>

To remove one account only, use **Settings > Accounts**, open the account and press **Remove**.
