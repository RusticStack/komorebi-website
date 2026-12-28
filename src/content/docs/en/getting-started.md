---
title: Install Komorebi
lede: Komorebi on your PC in about two minutes.
description: Check the Komorebi download, install it on Windows 10 or 11 (64-bit) or unzip the portable copy, then add or import an account.
---

1. Press **Download for Windows** on the [download page](/download).
2. Run the installer. The default installation for your Windows user needs no administrator rights.
3. On the welcome screen, [add your email account](/docs/adding-an-account) or [import accounts and signatures from classic Outlook](/docs/adding-an-account#outlook).

> **Windows SmartScreen may show a warning.** The installer has no Authenticode signature yet. [Check the file’s SHA-256](/download#check) before opening it. The download page has a PowerShell command for each file.

<details>
<summary>Other ways to install</summary>

- **Portable zip.** `komorebi-<version>-portable-x64.zip` holds `komorebi.exe`. Unzip it anywhere and run it. It keeps its data in `%LOCALAPPDATA%\komorebi`, like the installed app.
- **For all users.** The installer's first page, or `/ALLUSERS`, installs into `Program Files\Komorebi`. That needs administrator rights.
- **Without questions.** `/SILENT` or `/VERYSILENT`. A running Komorebi is closed first and started again afterwards.

</details>

<details>
<summary>Upgrading from 0.7 or 1.0</summary>

Install over the previous version. Your accounts, mail, rules, contacts and settings carry over. To change the theme or choose a background, open [Settings > Appearance](/docs/appearance).

</details>

## Uninstall

To clear saved passwords, [remove your data](/docs/remove-your-data) before uninstalling. Then use **Windows Settings > Apps**. The uninstaller asks whether to delete `%LOCALAPPDATA%\komorebi` too. The default is **No**.
