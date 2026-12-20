# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Note: `CLAUDE.md` is a symlink to `AGENTS.md` — edit `AGENTS.md` directly.

## About this blog

Personal blog for **Nishat Shahriyar** at [nishat.blog](https://nishat.blog). Nishat is a marketer and content systems builder at WPManageNinja (Fluent Forms, Ninja Tables, Fluent Support, and others). The blog covers WordPress SaaS marketing, systems thinking, SEO, AI-augmented content workflows, and personal topics. He also runs 4 newsletters (WPMore, SERP Lab SEO, nishishere.com, Nishnama) and writes in Bangla at nishnama.com.

## Commands

Always start the dev server in background mode:

```bash
npx astro dev --background   # start
npx astro dev status         # check if running (shows URL + PID)
npx astro dev stop           # stop
npx astro dev logs           # tail logs
npm run build                # production build → dist/
npm run preview              # preview the production build locally
```

No test runner or linter is configured.

## Architecture

Astro v7 static blog with MDX support. No UI framework (React/Vue/etc.) — all components are `.astro` files. No Tailwind — vanilla CSS only.

**Pages:**
- `/` — `src/pages/index.astro` (hero, "Latest posts" = 2 newest posts of any category as cards, "Recent writing" = the next 8, newsletters; both lists are sorted by `pubDate` and refresh automatically on every build)
- `/writings/` — `src/pages/writings/index.astro` (full post listing; there is no `/blog`)
- `/category/[category]/` — `src/pages/category/[category].astro` (noindex, excluded from sitemap)
- `/404` — `src/pages/404.astro` (custom, noindex)
- `/[slug]/` — `src/pages/[...slug].astro` (individual post — posts live at root, not under `/blog/`)
- `/about` — `src/pages/about.astro`
- `/rss.xml` — `src/pages/rss.xml.js`

**Content:** Blog posts in `src/content/blog/` as `.md` or `.mdx`. Schema in `src/content.config.ts`.

Post frontmatter:
```md
---
title: 'Post title'
description: 'Short description'
pubDate: 'Jul 08 2022'
updatedDate: 'Jan 01 2024'        # optional
heroImage: '../../assets/img.jpg' # optional — path relative to the post file
category: 'work-systems'          # personal | work-systems | hobby-projects | reading-list | watching-list
noindex: true                     # optional — archived copies; also add to the sitemap filter in astro.config.mjs
canonicalURL: 'https://...'       # optional — archived copies
---
```

**Layout:** `src/layouts/BlogPost.astro` wraps each post with `BaseHead`, `Header`, `Footer`, hero image, and auto-injects JSON-LD `BlogPosting` schema. No frontmatter changes needed for schema — it's automatic.

**Styling:** `src/styles/global.css` — tokens and global styles; light theme only (no dark mode). Per-component styles in scoped `<style>` blocks. Page container 1200px (`.wrap`), post reading column 720px. Full visual spec: `design.md` (read it before any UI work).

Tokens: `--color-ground`, `--color-surface`, `--color-band`, `--color-line`, `--color-ink`, `--color-ink-soft`, `--color-body`, `--color-link`, `--color-accent` (yellow), plus `--tag-*` category colours. Legacy aliases (`--accent`, `--bg`, `--text`, `--border`...) still work.

**Gotcha:** Astro drops the space between text and an inline element on the next line — write `text{' '}` before the `<a>`/`<mark>`.

**Fonts (redesign):** Inter (`--font-body`), Space Grotesk (`--font-display`), JetBrains Mono (`--font-mono`), self-hosted at build via Astro's font API with `fontProviders.google()` (configured in `astro.config.mjs`, rendered by `<Font>` in `BaseHead.astro`). No runtime Google Fonts requests. Old Atkinson files remain in `src/assets/fonts/` unused.

**Site constants:** `src/consts.ts` — `SITE_TITLE`, `SITE_DESCRIPTION`, `CATEGORIES`, `CATEGORY_TAG`, `NAV_ITEMS`, `KIT_FORM_ACTION`.

**Integrations:** `@astrojs/mdx`, `@astrojs/sitemap` (auto-generates `/sitemap-index.xml` + `/sitemap-0.xml` on every build).

## Third-party scripts

`src/components/ExternalSnippets.astro` is the single file for all third-party head scripts (Google Analytics, GTM, Pixel, Hotjar, etc.). It is imported first inside `BaseHead.astro` so it loads at the top of `<head>` on every page. To add or disable a script, edit only this file.

Current active scripts: Google Analytics 4 (`G-QNTCGMT79H`).

## SEO

- JSON-LD `BlogPosting` schema — auto-injected in `BlogPost.astro` for every post
- Sitemap — `@astrojs/sitemap` generates it at build time; `public/robots.txt` references it; footer links to it
- `BaseHead.astro` includes canonical URL, OG tags, Twitter card, and `<link rel="sitemap">`
- Default OG image falls back to `src/assets/nishat.png`

## Deploy

- GitHub repo: `github.com/rednishat/nishat.blog`
- `.github/workflows/deploy.yml` — GitHub Actions deploys to GitHub Pages on every push to `main`
- `public/CNAME` contains `nishat.blog` — preserves custom domain after each deploy; do not delete
- Custom domain DNS: Spaceship.com → 4 A records to GitHub Pages IPs + CNAME `www` → `rednishat.github.io`

## Current state (as of 2026-12-20)

- Redesign live since 2026-12-20 (merged to `main`, commits `6d9385a` + `aecece9`): new header/footer/home/about/writings/category/post layouts, hamburger menu under 900px, custom 404, self-hosted Inter / Space Grotesk / JetBrains Mono
- 24 posts, all URLs and bodies unchanged by the redesign (verified against live)
- Google Analytics wired up via `ExternalSnippets.astro`
- Sitemap (23 URLs; noindex copies and category pages excluded), robots.txt, JSON-LD (BlogPosting + Person) in place

## Documentation

- Full docs: https://docs.astro.build
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Routing](https://docs.astro.build/en/guides/routing/)
- [Styling](https://docs.astro.build/en/guides/styling/)
