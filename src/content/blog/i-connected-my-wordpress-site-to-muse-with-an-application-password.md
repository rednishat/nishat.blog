---
title: 'I connected my WordPress site to Muse with an Application Password. Here is how.'
description: 'Claude already managed nishishere.com through an Application Password and the REST API. Here is how I gave Muse the same access in about five minutes.'
pubDate: 'Dec 22 2026'
category: 'work-systems'
heroImage: '../../assets/i-connected-my-wordpress-site-to-muse-with-an-application-password.webp'
---

Claude already manages my WordPress site [nishishere.com](https://nishishere.com) through an Application Password and the REST API. It can edit, delete, and interlink content. I wanted Muse to have the same access, so I can give the work to either assistant. Muse already had my GitHub by then, and that night is its own post: [I gave Muse my GitHub](https://nishat.blog/i-gave-muse-my-github/).

The connection took two attempts and about five minutes. Here is the exact process.

## TL;DR

- Claude was already connected to nishishere.com through an Application Password and the WordPress REST API.
- I asked Muse to do the same, and it worked on the second attempt.
- Muse can now manage content on my site: create, edit, delete, and interlink posts and pages.
- The credential never passed through chat. It went straight to secure storage.

## The process

1. In WordPress admin, go to Users → Profile → Application Passwords and create one named "Muse".
2. Muse's secure vault stores one credential value, so I converted my username and application password into a Basic authorization header value on my own machine: `printf 'username:xxxx xxxx xxxx xxxx' | base64`, then added `Basic ` in front.
3. I pasted that line into Muse's secure connection page. It went straight to secure storage. Muse never saw it in chat.
4. Muse verified the connection with a harmless read, my user profile, and confirmed administrator access.

My first attempt failed with "not logged in" because the format was slightly off. Re-entering it exactly as `Basic <base64 of username:password>` fixed it.

## What Muse can do now

Muse can work on nishishere.com through the REST API: create, edit, delete, and interlink posts and pages, manage media, categories, tags, and menus, and change site settings the API exposes.

The same approval rule applies as everywhere else: exact changes shown to me before anything goes live or gets deleted.

First thing I asked: are there any draft posts? Yes. One post draft, "Did My Newsletter Archive Survive the Move to WordPress?", plus two page drafts.

## What I learned

- Application Passwords are the clean way to give an AI assistant WordPress access. No plugin, revocable anytime, and the credential never passes through chat.
- Format matters. Basic auth wants exactly `Basic <base64 of username:password>`, spaces in the application password included.
- Verify with a harmless read first. One profile check proved the whole connection.

## Related reading

- [Shared Brain for my AI assistants](https://nishat.blog/shared-brain-for-my-ai-assistants/)
- [Google Analytics in Claude Desktop](https://nishat.blog/google-analytics-mcp-claude-desktop/)
- [I replaced the paid part of Lately with a Telegram bot](https://nishat.blog/i-replaced-the-paid-part-of-lately-with-a-telegram-bot/)
