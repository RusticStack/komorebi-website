---
title: Read the FAQ
lede: Short answers, so you can get back to your mail.
description: Short answers about Komorebi's price, email providers, Gmail and Outlook.com, SmartScreen, privacy, languages, the calendar and what it will not do.
---

## Is Komorebi free?

Yes. Free and open source under GPL-3.0-or-later. No ads, no paid tier, no account to create.

## Which providers work?

Any provider with IMAP and SMTP and a password or app password. 26 are built in, such as Gmail, iCloud Mail, Yahoo Mail and Fastmail, and each says whether it needs an app password. Any other server goes in with **Add provider**.

## Does it work with Gmail or Outlook.com?

Gmail works if your account lets you [create an app password](/docs/adding-an-account). Outlook.com and Microsoft 365 require Microsoft sign-in, which Komorebi does not support. [Importing from classic Outlook](/docs/adding-an-account#outlook) still requires a supported account.

## Why does SmartScreen warn?

The installer has no Authenticode signature yet. [Check the file’s SHA-256](/download#check) before opening it.

## Does it send anything to its developers?

No. There is no telemetry and no Komorebi server. See [what leaves your PC](/docs/privacy-and-network).

## Which languages does it speak?

English and European Portuguese. It follows the Windows display language; **Settings > General > Language** can pin one.

## Why does the taskbar flash without a banner or sound?

Komorebi controls the flash separately. In **Settings > General > Banner and sound**, choose **Test notification**. If the sample alert is missing or new mail stays silent, [check the tray menu, your account and Windows notifications](/docs/notifications-and-tray).

## Where did the theme setting go?

Open [Settings > Appearance](/docs/appearance) to follow Windows, pick a light or dark theme or set your own colours and background. High contrast themes are unavailable.

## What changed in Komorebi 1.1?

You can [add pictures to messages](/docs/composer), [use tables in signatures](/docs/signatures), [manage folders](/docs/keyboard-shortcuts#folders) and import accounts from classic Outlook. With no message selected, Today shows unread mail and drafts. When there’s no unread mail, you see the Rest scene. See the [changelog](/changelog).

## Is there a calendar?

No. An invitation shows a card with **Accept**, **Tentative** and **Decline**. Your reply goes only to the organiser. Use **Save .ics** to open the invitation in your calendar app.

## Does it run on Arm, macOS or Linux?

No. Windows 10 and 11 on x64 only.

## Can it read S/MIME or PGP mail?

No. Encrypted mail is shown as encrypted, and you can save it for a program that has the key.

## Will it get AI features?

No. AI features and telemetry are non-goals of the project.

## Where do I report a problem?

On [GitHub Issues](https://github.com/RusticStack/komorebi/issues).
