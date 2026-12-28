---
title: Add an account
lede: Sign in with your email address or import accounts from classic Outlook.
description: Add an account to Komorebi, create an app password for Gmail or another provider, or import accounts and signatures from classic Outlook on this PC.
---

1. Press **Add your email account**. For another account, use **Settings > Accounts > Add another account**.
2. Type your email address and press **Continue**. If Komorebi can’t find your provider, search the list or press **Add provider**.
3. Enter the password or app password requested and press **Sign in**.

In **Make it yours**, add a name and signature and press **Done**, or press **Skip**. When **You're all set** appears, press **Open your inbox**.

> **App passwords for Gmail and other providers.** If prompted, turn on two-step verification first. Press **Create app password** and confirm to open your provider’s page in your browser. Paste the new password into Komorebi. It removes spaces and saves the password in Windows Credential Manager.

<details>
<summary>Import from classic Outlook</summary>
<div id="outlook">

1. Choose **Import from Outlook** on the welcome screen or in **Settings > Accounts**.
2. Select the accounts and signatures you want from this PC and press **Continue**.
3. Sign in to each account. Komorebi downloads mail from the server and never reads Outlook’s saved passwords.

The new Outlook keeps accounts and signatures online, so there’s nothing to import from this PC. Import can’t add Outlook.com or Microsoft 365 accounts.

</div>
</details>

<details>
<summary>The 26 providers</summary>

- **App password:** AOL Mail, Fastmail, Gmail, Google Workspace, iCloud Mail, Infomaniak, Posteo, Yahoo Mail. Libero Mail and Purelymail only if two-step sign-in is on.
- **Turn on IMAP first** for GMX, GMX.com, WEB.DE, Zoho Mail and Yandex Mail. Yandex also needs an app password, as does Zoho with two-step sign-in. Mail.com needs a paid plan.
- **Account password:** Free, mailbox.org, Orange, Postale.io, Seznam Email.
- **Proton Mail** needs Proton Mail Bridge running on this PC.
- **Outlook.com** and **Microsoft 365** are listed but unavailable because Komorebi can’t sign in with Microsoft.

If your domain has no built-in settings, Komorebi looks up its mail host when you press **Continue**. It may also fetch an [account icon from your domain](/docs/privacy-and-network).

</details>

<details>
<summary>Any other server</summary>

- Press **Add provider** and fill in the IMAP and SMTP servers. Plaintext connections are refused.
- A relay on your own network can use **This server does not need a sign-in for sending**.
- For a self-signed server, press **Review certificate**: [Trust your own server](/docs/certificates).

</details>

<details>
<summary>If it does not connect</summary>

- A failed check says what went wrong. **Show details** lists every step.
- Komorebi has no **Sign in with Google** button. If your Google account can’t create app passwords, you can’t add it yet.
- Use **Set username** if your login differs from your address.

</details>

Removing an account leaves its mail on the server; its drafts and Outbox messages are lost, and Komorebi tells you how many first.
