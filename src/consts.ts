export const SITE_TITLE = 'nishat.blog';
export const SITE_DESCRIPTION = 'Personal blog by Nishat Shahriyar. Writing about tech, marketing, AI tools, my workflows — plus the things I read, watch, and enjoy.';

export const CATEGORIES = {
	personal: {
		label: 'Personal',
		description: 'Self-reflection, habits, challenges and identity.',
	},
	'work-systems': {
		label: 'Work & Systems',
		description: 'Running marketing, newsletters and content systems.',
	},
	'hobby-projects': {
		label: 'Hobby Projects',
		description: 'Newsletters, side projects and experiments I run for the fun of it.',
	},
	'reading-list': {
		label: 'Reading List',
		description: 'Monthly digests of the articles worth reading.',
	},
	'watching-list': {
		label: 'Watching List',
		description: 'Monthly digests of the videos worth watching.',
	},
} as const;

export type CategorySlug = keyof typeof CATEGORIES;

// Maps a category slug to the tag colour set defined in global.css
export const CATEGORY_TAG = {
	personal: 'personal',
	'work-systems': 'work',
	'hobby-projects': 'hobby',
	'reading-list': 'reading',
	'watching-list': 'watching',
} as const;

export const NAV_ITEMS = [
	{ label: 'All Writings', href: '/writings/' },
	{ label: 'Reading List', href: '/category/reading-list/' },
	{ label: 'Watching List', href: '/category/watching-list/' },
	{ label: 'Work & Systems', href: '/category/work-systems/' },
	{ label: 'Personal', href: '/category/personal/' },
	{ label: 'Hobby Projects', href: '/category/hobby-projects/' },
	{ label: 'About Me', href: '/about/' },
];

export const KIT_FORM_ACTION = 'https://app.kit.com/forms/4833546/subscriptions';
