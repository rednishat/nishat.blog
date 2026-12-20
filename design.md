# nishat.blog — Design System

Reference for the visual language, layout rules and component patterns of the redesign (live since 2026-12-20). Follow this when building new pages or components. Tokens live in `src/styles/global.css`; component styles are scoped `<style>` blocks.

## Philosophy

Editorial, warm and friendly: an off-white page, deep navy ink, one yellow accent, soft rounded cards. Vanilla CSS only, no Tailwind or UI framework. **Light theme only** (no dark mode).

## Typography

All fonts are self-hosted at build via Astro's font API (`fontProviders.google()` in `astro.config.mjs`, rendered by `<Font>` in `BaseHead.astro`). No runtime Google Fonts requests.

| Role | Font | Variable | Weights |
|---|---|---|---|
| Body | Inter | `--font-body` | 400, 500, 600, 700 |
| Headings / display | Space Grotesk | `--font-display` | 500, 600, 700 |
| Labels, dates, code | JetBrains Mono | `--font-mono` | 400, 500 |

To add a font or weight, edit `astro.config.mjs` (and a `<Font>` tag in `BaseHead.astro` for a new variable). Do not add `<link>` tags to Google Fonts.

Scale: body 17px (16px under 760px), line-height 1.7. h1 3rem / h2 2rem / h3 1.375rem / h4 1.125rem (h1 2.25rem and h2 1.625rem under 760px). Headings use display font, weight 700, tight negative letter-spacing. Post prose: 18px (17px mobile), line-height 1.8.
`.mono` = uppercase mono label, 13px, letter-spacing 0.08em, `--color-ink-soft`.

## Colour tokens (`:root`)

| Token | Value | Use |
|---|---|---|
| `--color-ground` | `#fafaf7` | Page background |
| `--color-surface` | `#ffffff` | Cards, dialog |
| `--color-band` | `#f1f1ea` | Hover fills, subtle bands |
| `--color-line` | `#e4e4dc` | Borders, dividers |
| `--color-ink` | `#0e1a3a` | Headings, primary buttons, dark panels |
| `--color-ink-soft` | `#4a5370` | Muted text |
| `--color-body` | `#1f2a4a` | Post body text |
| `--color-on-ink` | `#fafaf7` | Text on dark |
| `--color-link` | `#2350d8` | Links, active nav |
| `--color-accent` | `#f5c518` | Yellow highlight, progress bar, blockquote border |
| `--color-red` / `--color-blue` / `--color-green` | `#e5483a` / `#4c7bff` / `#1f9d55` | Decorative accents |

Category tag colours: `--tag-reading-*` (blue), `--tag-watching-*` (red), `--tag-personal-*` (yellow), `--tag-work-*` (green), `--tag-hobby-*` (grey), each with `-bg` and `-ink`. Legacy aliases (`--accent`, `--bg`, `--text`, `--border`, `--code-bg`...) still exist for older markup.
**Rule:** never hardcode a colour; use a token (the few hover shades such as `#1b2a57` for navy hover are the only exceptions).

## Layout

- `.wrap`: `max-width: var(--container-page)` (1200px), side padding `var(--gutter)` (40px, 20px under 760px).
- Reading column: `--container-read` 720px for post body.
- Radii: `--radius-sm` 12, `--radius-md` 18, `--radius-lg` 24, `--radius-xl` 32. Buttons 14, images in prose 16, pills 999.
- Breakpoints: **900px** (header collapses to hamburger menu), **760px** (gutter, type scale and hero shrink).

## Components (`src/components/`)

- **Header**: sticky, 72px (64px mobile), blurred ground background, logo mark + wordmark, nav links from `NAV_ITEMS` in `src/consts.ts`, Subscribe button opening a `<dialog>`. Under 900px the links collapse into a hamburger dropdown (`aria-expanded`, closes on link click or Escape).
- **Footer**: `SubscribeBox` (navy panel with Kit form) + link bar (About, All Writings, X, LinkedIn, Bluesky, RSS, Sitemap).
- **SubscribeForm / SubscribeBox**: posts to `KIT_FORM_ACTION` in `consts.ts` (Kit form 4833546). `variant="dark" | "light"`, `idPrefix` keeps ids unique.
- **PostRow**: date (mono) · title · `CategoryTag`; used on home, `/writings/`, category pages, 404.
- **CategoryTag**: pill coloured by `CATEGORY_TAG` mapping in `consts.ts`.
- **Buttons** (`global.css`): `.btn` outlined, `.btn-primary` navy fill, 48px high.

## Pages

- `/` hero (headline with yellow `<mark>`, avatar), Latest posts (2 newest posts of any category as cards), Recent writing (the next 8 rows; both auto-update by `pubDate`), four newsletters, profile strip.
- `/about/` hero, "My WordCamp journey" card, bio, stats, timeline, Say hi (`#say-hi`), subscribe (`#subscribe`). Contains the Person JSON-LD.
- `/writings/` all posts, `/category/[category]/` per-category lists (noindex, not in sitemap).
- `/404` custom 404 (noindex).
- Posts (`BlogPost.astro`): reading and watching lists use the link-list layout (left-aligned head, "In this issue" contents); other posts use the centred story layout. Both have breadcrumb, byline, share buttons (X, LinkedIn, copy link), reading-progress bar, related posts and prev/next.

## Prose

Links underlined, blockquote with 4px accent left border, inline code on `--code-bg`, code blocks navy with light text and horizontal scroll, images rounded 16px, tables full width with 1px line borders.

## Patterns to follow

- **Whitespace trap:** Astro's HTML compression drops the space between text and an inline element when they sit on different lines. Write `text{' '}\n<a ...>` or keep them on one line (this caused "my**mind**" and "news,HighDegree" bugs).
- Scoped styles per component; only reset, type scale and tokens go in `global.css`.
- Forms and the subscribe box live in `Footer`/`Header`, not on individual pages.
- JSON-LD `BlogPosting` is injected by `BlogPost.astro`; no frontmatter needed.
- Third-party scripts go only in `src/components/ExternalSnippets.astro`.
- Check mobile (360px) and desktop before shipping; keep tap targets at least 40px.
