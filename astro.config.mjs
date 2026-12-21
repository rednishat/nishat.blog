// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	build: { inlineStylesheets: 'always' },
	site: 'https://nishat.blog',
	integrations: [mdx(), sitemap({
			// Exclude category archives and posts that are noindex (keep in sync with `noindex: true` frontmatter)
			filter: (page) =>
				!page.includes('/category/') && !page.includes('/nichenish-issue-01/') &&
				!page.includes('/nichenish-issue-02/') &&
				!page.includes('/wordcamp-kathmandu-2026-experience/') &&
				!page.includes('/wordcamp-sylhet-2026-experience/'),
		})],
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Inter',
			cssVariable: '--font-body',
			weights: [400, 500, 600, 700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', '-apple-system', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Space Grotesk',
			cssVariable: '--font-display',
			weights: [500, 600, 700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['system-ui', 'sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'JetBrains Mono',
			cssVariable: '--font-mono',
			weights: [400, 500],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['ui-monospace', 'monospace'],
		},
	],
});
