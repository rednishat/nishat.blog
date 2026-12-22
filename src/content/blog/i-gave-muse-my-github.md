---
title: 'I gave Muse my GitHub. It published my blog, replaced 17 images, and fixed my site.'
description: 'I connected Muse to GitHub on 21 December. It published a post by commit, replaced 17 feature images, fixed four audit issues, and set up daily WordPress snapshots.'
pubDate: 'Dec 22 2026'
category: 'work-systems'
heroImage: '../../assets/i-gave-muse-my-github.webp'
---

On 21 December, I connected Muse to my GitHub account. By the next morning, it had published a blog post, replaced 17 feature images, fixed four problems from a site audit, and set my homepage social card. Every change went live as a commit. I approved each step, and Muse did the work.

This post is the record of that night, including two failed builds and one bug that reported 78 deleted posts that were never deleted.

## TL;DR

- I connected Muse to my GitHub account and gave it access to my nishat.blog repo.
- Muse published a blog post by commit, with screenshots I supplied.
- Muse replaced 17 feature images across my Reading List, Watching List, and three articles.
- A diagnostic audit found four issues, and Muse fixed all four.
- My four WordPress sites now commit a daily snapshot to their GitHub repos.

## Connecting GitHub

I connected GitHub to Muse with OAuth and selected the repos Muse can access. The main one is rednishat/nishat.blog, my Astro site on GitHub Pages. Muse checked the repo structure first. Posts live in `src/content/blog/`, images in `src/assets/`, and every push to main deploys the site.

## Publishing a post by commit

I gave Muse four screenshots and one instruction. Place them where they suit in the blog, commit the blog with its feature image, and change nothing else.

Muse placed the screenshots, matched the frontmatter to my repo format, and committed. Two builds failed. The reason is worth knowing: binary images cannot go through the GitHub API as base64 text. They have to be uploaded as real files.

Once Muse uploaded the images properly, the deploy succeeded. The post is live: [Shared Brain for my AI assistants](https://nishat.blog/shared-brain-for-my-ai-assistants/).

## Replacing feature images

My [Reading List](https://nishat.blog/nishat-monthly-reads-issue-7-november-2026/) and [Watching List](https://nishat.blog/what-ive-been-watching-issue-7-november-2026/) feature images were flat cards Claude made earlier. I approved a new style: dark navy, glowing orbs, the month name in the image, exact counts taken from each article's intro, and graphics that match each month's main topics.

Muse generated all 14 images, 7 Reading and 7 Watching. I reviewed them, and Muse committed them by replacing the same filenames in `src/assets/`. No post files changed.

Then I asked which other articles still had Claude-made feature images. Three did: [Google Analytics in Claude Desktop](https://nishat.blog/google-analytics-mcp-claude-desktop/), [How I redesigned my blog with Claude](https://nishat.blog/how-i-redesigned-my-blog-with-claude/), and [I replaced the paid part of Lately with a Telegram bot](https://nishat.blog/i-replaced-the-paid-part-of-lately-with-a-telegram-bot/). For those, I wanted a different style: me in the design as a cartoon character, made from my profile photo. Muse made samples, I approved, and the three cartoon images replaced the old cards.

## The diagnostic audit

I asked Muse to run a diagnostic audit through the full site. It checked 34 pages, 81 internal links, and 68 images. It found four issues:

1. Hero and avatar images had empty alt text.
2. The RSS feed was sorted alphabetically, not by date.
3. HTTP did not redirect to HTTPS.
4. The Twitter card meta used the wrong attribute form.

I said fix all four. Muse committed the template fixes, turned on Enforce HTTPS in GitHub Pages settings, and verified each fix live.

## Homepage social card

I shared my homepage intro text and a scuba diving photo. Muse built a social card in Space Grotesk, my site's headline font, with nishat.blog on the left and the photo cropped into a card on the right. I approved it, and Muse committed it as the homepage feature and social image. I also rewrote the site description, and Muse committed that too. The [homepage](https://nishat.blog/) and [writings page](https://nishat.blog/writings/) now show a feature image preview when you hover over a post title.

Later I ran PageSpeed Insights. Mobile scored 94 for performance and 100 for accessibility, best practices, and SEO. Desktop scored 99 and three 100s. I had Muse fix two more things from that report: responsive sizes for the homepage card images, and inlined CSS to shorten the critical request chain.

## My WordPress sites now commit to GitHub too

I have four WordPress sites, each with a matching GitHub repo: wpmore.net, nishnama.com, serplabseo.com, and nishishere.com. I like the green squares on my GitHub contribution graph, and I wanted site changes to show up as commits.

Every night, Muse checks each site's public data: site title and description, posts, pages, and sitemap URLs. It commits a snapshot to the matching repo only if something changed. Each repo also has a changelog. When I publish or update a post, the entry names it and links to the published URL.

One bug is worth documenting. A snapshot run failed to fetch the second page of NishNama's posts and reported 78 posts as removed. Nothing was removed. Muse fixed the fetch to retry and abort on incomplete data instead of committing a partial snapshot, and cleaned the false changelog entries.

## Update, 23 December: the snapshots run themselves now

One thing annoyed me. Every Muse commit needs my approval click, because GitHub write permission in Muse only offers Ask or Deny. There is no Allow. So the nightly snapshot was automatic except for one click from me, every night.

The fix was to take Muse out of the loop. Each repo now has a GitHub Actions workflow and a small snapshot script. Every night at 11:52pm Dhaka time, GitHub itself checks the site, writes the snapshot and changelog, and commits with its own bot account. No approval, no click.

I added the two files to each repo by hand, one repo at a time, and ran each workflow once to verify. All four committed cleanly. Then Muse turned off its own nightly job so nothing double-commits.

The lesson: when an AI assistant's permission system blocks full automation, move the recurring part into the platform's own automation and keep the assistant for setup and verification.

## What I learned

- Binary files and the GitHub API do not mix. Upload images as files, not encoded text.
- A snapshot system must abort on incomplete data. A partial fetch looks exactly like deleted content.
- Public repos get public data only. Plugin versions stay out.

## Related reading

- [Shared Brain for my AI assistants](https://nishat.blog/shared-brain-for-my-ai-assistants/)
- [How I redesigned my blog with Claude](https://nishat.blog/how-i-redesigned-my-blog-with-claude/)
- [I connected my WordPress site to Muse with an Application Password](https://nishat.blog/i-connected-my-wordpress-site-to-muse-with-an-application-password/)
