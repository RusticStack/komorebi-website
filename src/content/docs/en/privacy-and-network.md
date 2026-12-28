---
title: See what leaves your PC
lede: See which connections happen automatically and how to turn off account icon requests.
description: When Komorebi connects to your mail domain, how to turn off account icons from the web and what it reads from classic Outlook.
---

Komorebi has no telemetry, no ads and no analytics. There is no Komorebi server.

| To | What | When |
|---|---|---|
| Your mail servers | Sign-in, sync, folder changes and the mail you send | While Komorebi runs, over TLS or STARTTLS |
| Your CardDAV servers | Contacts | Only where you turned sync on |
| Your DNS resolver and your domain's web server | Your domain name | When you look up server settings |
| Your mail domain's website | Account icon requests | When you add the account, then at most once every 30 days |
| A message's image hosts | Requests for its images | Only after you choose to load them |
| GitHub | Update checks | On request or at most once a day if enabled. Downloads wait for **Download and install** |

> **Account icons are on by default.** Turn off **Settings > Privacy > Icons from mail domains** to stop these requests and remove downloaded icons. Pictures you choose yourself stay on your PC.

Komorebi looks for an icon only if the account has no picture of its own and the domain is outside the built-in provider list. The site sees your IP address and the domain. Komorebi sends no account details or cookies.

<details>
<summary>Images and links in messages</summary>

Images sent inside a message appear straight away. For remote images, choose **Load once** or **Always load from** for a particular address. Revoke that permission in **Settings > Privacy**. Web links open in your browser only after you confirm the full address.

</details>

<details>
<summary>What Komorebi reads from classic Outlook</summary>

The welcome screen checks local profiles and signatures to offer an import. Komorebi never reads Outlook's saved passwords or changes its files. It saves only the signatures and accounts you select, then downloads mail from your server when you sign in.

</details>

Mail, contacts, rules and settings live in `%LOCALAPPDATA%\komorebi`. Passwords live only in Windows Credential Manager. The full list is on the [Privacy](/privacy) page.
