---
title: 'How I redesigned my blog with Claude: the full process, step by step'
description: 'A plain-words, step-by-step account of how I redesigned my blog with Claude: first draft, comments, article pages, About page, signup form, checks and local testing.'
pubDate: 'Dec 20 2026'
category: 'work-systems'
heroImage: '../../assets/how-i-redesigned-my-blog-with-claude.webp'
---

I redesigned my blog, [nishat.blog](https://nishat.blog), by talking to Claude and leaving comments on a design, and I did not write any code myself. This post walks through every step in plain words, so you can follow the same process even if you have never built a website.

The short version:

- I described the look I wanted, and Claude built a first design I could see on screen.
- I fixed the design by leaving short comments on the exact spot I wanted changed.
- I connected every signup box to my real email list.
- I kept a second copy of the design in another tool and checked that both copies matched.
- Claude moved the final design into my real site on a separate draft copy, so nothing goes live until I say so.

If you write for a living and the word “code” makes you nervous, this post is for you. Every step below says what I asked for, what Claude did, and what I checked.

## The tools, in plain words

Six names show up in this post. You do not need to learn them. You only need to know what each one does for you.

| Tool | What it is | What I used it for |
|---|---|---|
| [Claude](https://claude.ai) | The AI assistant I talked to | Building the design, writing the code, checking my work |
| Claude Design | A page where Claude draws a website as a picture you can click and comment on | The main design, with four pages |
| [Doop](https://doop.design) | A second design board, like a shared whiteboard for screens | A backup copy that I compared against the first |
| [Astro](https://astro.build) | The toolkit my blog is built with. It turns my posts into web pages | The real site that readers visit |
| [GitHub](https://github.com) | The place my site’s files are stored, with a full history of changes | Keeping a safe record, and publishing the site |
| [Kit](https://kit.com) | The email service that holds my subscriber list | Every signup box on the new design |

One more word matters a lot later: a branch. A branch is a draft copy of your whole site. You can change anything in it, and the live site stays untouched until you decide to merge the draft back in.

## Step 1: ask for a first draft

I started with one sentence: I wanted to redesign [nishat.blog](https://nishat.blog) into a modern design that mirrors my personality, and I asked Claude to design the first draft.

Claude came back with a homepage I could see and scroll. It had a menu bar at the top, a large intro with my name, a photo, two cards for my latest posts, a list of recent writing, a section for my four newsletters, a signup box, and a footer. The colors were an off-white background with deep navy text, plus yellow, red and blue accents.

Then I gave feedback in plain English, the way you would to a human designer:

- I asked for a modern font, and Claude suggested a few. I kept [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) for headings, [Inter](https://fonts.google.com/specimen/Inter) for body text, and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for small labels.
- I changed “content writer” to “Digital Marketer” in my story, because that is how I started at [WPManageNinja](https://wpmanageninja.com).
- I asked Claude to remove obvious AI-sounding lines. First drafts from any AI tend to sound generic, so I read every sentence and replaced the weak ones.
- I added my photo as a circle and removed a “/now” section I did not need.
- I replaced the intro with my own words: “I write about things I find interesting: technology, ideas, and whatever else is on my mind.” Under it I pasted my real bio.

The lesson from this step: let the AI handle layout, and write the important sentences yourself. A design with your own words in it already feels like you.

## Step 2: fix things by commenting on the exact spot

The best feature of the design page is the comment tool. You click any element, such as a heading, a button or a box, and type what you want changed. It works like sticky notes on a printed page. You never have to describe where something is, because the note is attached to it.

Here are real comments I left on the homepage, and what they did:

- On the line “Writing from Sylhet, Bangladesh” I wrote “remove this”, and it was gone.
- On the button “Read the latest issue” I asked for “Read the latest writing”, linked to my [All Writings](https://nishat.blog/writings) page, and I asked for “All Writings” in the menu.
- On “More about me” I wrote “link to about me page”.
- On the Subscribe button I asked for a popup that shows my Kit signup form.
- On my photo I wrote “use this” and attached a new black-and-white headshot.
- On my bio line I asked for the title “Product Marketer | Leading Product Marketing at WPManageNinja”.
- On the footer I asked for “About Me” and “All Writings” links under the logo, and “, Bangladesh” after “Made in Sylhet”.
- On the small “Built with Kit” credit I wrote “remove this”.

I also did not make up the menu items. I asked Claude to read my live blog and find every category, then add them to the navigation. The menu now has All Writings, Reading List, Watching List, Work & Systems, Personal, Hobby Projects and About Me.

Short, specific comments work better than long explanations. One comment, one change.

## Step 3: design the article pages from a live example

A homepage is one page. A blog has hundreds of posts, so I needed a design for the page that holds a post. My posts come in two shapes, so I designed two layouts.

**The reading list layout.** I gave Claude the link to one of my live issues, [Monthly Reads Issue 5](https://nishat.blog/nishat-monthly-reads-issue-5-september-2026/), and said to keep the content and match that page. Then I added requests as comments:

- Make the “In this issue” box sticky, so it stays on screen while you scroll.
- Make it change as you scroll, so the section you are reading is highlighted. It works like a table of contents where each line is a link to its section.
- Remove a duplicated heading, because one element should say it once.
- Add share buttons for LinkedIn and X.
- Add a “next post” card on the right, beside the “previous” card on the left.
- Remove the Bangla link from the page.

I also told Claude that Watching List posts should follow the same layout, because those issues have the same shape.

**The story layout.** For a long personal post, I pointed Claude at my [WordCamp Sylhet 2026 experience](https://nishat.blog/wordcamp-sylhet-2026-experience/) page. It became the design for every post in the Personal category.

The rule I set was simple: every future post follows the design of its category. When I publish a new post and pick “Personal”, the site uses the story layout by itself. When I pick “Reading List” or “Watching List”, it uses the contents-box layout. I do not design a page per post.

## Step 4: build the About page from your own facts

The About page took the most back and forth, because it holds facts about me, and an AI can get facts wrong.

I kept my existing [About](https://nishat.blog/about/) text. Claude added structure around it: a short headline, a photo, a timeline, a numbers section, a list of my newsletters, and a short list titled “New here? Start with these”.

Three parts needed my corrections:

- **The WordCamp card.** Claude first drew a map with pins. I said no, I wanted an infographic. It became three number tiles (6 WordCamps, 3 countries, 4 years), a colored bar that shows how many were in each country, and a numbered list of every WordCamp. Later I fixed a date: WordCamp Malaysia was in 2025, not 2026.
- **The timeline.** Claude’s first version had more steps than I ever had. I wrote back that I had only three: Digital Marketer, then Marketing Strategist, then Digital Marketing Lead. I added “Assigned to launch Fluent Support in 2021” to the second step, changed the last title to Product Marketing Lead, and added a new first box for 2010: Affiliate Marketer. Its text says I started building websites on GeoCities in 2006 and 2007, then moved to WordPress, then built AdSense niche sites and Amazon affiliate sites and ranked them with SEO.
- **The numbers.** I asked for FluentPlayer to be added, newly launched, with 2,000+ users and growing.

I also fixed two layout problems by pointing at them: a left column that rendered empty, and a box I did not want. Both fixes took one comment each.

The lesson: never trust an AI draft with facts about your own life. Read every date, title and number, and correct it in the same place where you spot it.

## Step 5: connect the signup boxes to your real email list

A design with a signup box that does nothing is only a picture. Mine has signup boxes in five places: the popup behind the Subscribe button, and a block at the bottom of the homepage, the article pages, the story pages and the About page.

I use [Kit](https://kit.com) to send my newsletters. Kit gives you a small piece of embed code for each signup form. I copied mine and pasted it into the chat with the words: “here is the kit form html embed”. Claude read it and pointed every signup box in the design at that same form.

In plain terms, every box now sends the email address to one place, my Kit form, which means every new subscriber lands on one list. I added comments in the design to make sure none was missed, for example “this should sync to my kit form in all pages”.

Two details to know:

- Kit’s own default form looks plain. Claude kept the form itself and styled the box to match the rest of the site, and I removed Kit’s small “Built with Kit” credit.
- The design previews are connected to the real form. If you test a signup, the address goes to your real list, so use your own email.

## Step 6: keep a second copy and check that both match

I also asked Claude to rebuild the same design in [Doop](https://doop.design), a second design board. A second copy is a safety net. It also gives you something to compare against, and comparing is how you find mistakes.

Then I asked one question: “check all pages, are they all the same in Doop and Claude, fix all issues.”

Claude compared the text of every page in both places and found real differences:

- The homepage in the first tool was behind. It still showed old September posts and a section called “Series” that I never asked for. Claude replaced them with my December, November, October and August posts, with their real categories and links.
- The About page and the story page in Doop were missing content I had added in the first tool, such as the WordCamp card and the timeline.
- The reading list page in Doop was a short sample. Claude rebuilt it with all 153 links, in six sections, and fixed a wrong count in the contents box, which said 57 where the real number was 52.
- Two boards overlapped on the canvas, so Claude moved one.

Without this check, I would have approved a design that looked finished but disagreed with itself. If you work with an AI, ask it to audit its own work this way. It finds things you will not notice by looking.

## Step 7: move the design into the real site, on a draft copy

Until now, everything was a picture. A picture does not publish anything. My real blog is a separate project that lives in a folder on my Mac.

Here is how the real site works. My posts are text files in that folder. [Astro](https://astro.build) reads them and builds every web page. [GitHub](https://github.com) stores the whole project, and it is set up so that the moment I send changes to its main version, the live site updates by itself.

That last part is the risk. If an AI changed the main version, my live blog would change before I had checked anything. So the first thing Claude did was create a branch called “redesign”, a draft copy of the whole site. Everything below happened in the draft. The live site stayed as it was.

I gave Claude access to the project folder on my computer, and it did the work there. In plain terms, it:

1. Replaced the site’s colors, fonts and spacing with the ones from the design.
2. Rebuilt the menu at the top, with all seven links and the Subscribe popup, and rebuilt the footer.
3. Rebuilt the homepage, the All Writings page, the category pages and the About page.
4. Rebuilt the post page, so it shows the contents box for Reading and Watching lists, the story layout for everything else, share buttons, and previous and next cards.
5. Pointed every signup box at my Kit form.

My 24 existing posts were not rewritten. Only the design around them changed.

One choice came with this move: the new design has a light look only. The old site had a dark mode, and I did not carry it over. If you want dark mode back, ask for it as a separate step.

## Step 8: test on your own computer before anything goes live

I asked one question first: “can I test the site from a local build?” A local build is a copy of the site that runs only on your own computer, so nobody else can see it.

Claude ran a check called a build. A build asks Astro to assemble every page of the site. If anything is broken, the build stops and shows an error. Mine finished with 32 pages and no errors.

To see the pages yourself, you run two commands in the project folder on your computer:

1. `git checkout redesign` switches to the draft copy.
2. `npx astro dev` starts the site on your computer. Then you open [http://localhost:4321](http://localhost:4321) in your browser.

Here is the list I will use to check it:

- Open the homepage and click every menu link.
- Open one Reading List issue, scroll down, and watch the contents box highlight each section.
- Open one Personal post and check that it uses the story layout.
- Open the About page and read every date and title again.
- Open the Subscribe popup and sign up with my own email address.
- Open the site on my phone, or shrink the browser window to the width of a phone.

When all of this looks right, I will send the draft to GitHub and merge it into the main version. That is the moment the redesign goes live, and I decide when it happens. At the time of writing, the new design runs only on my computer.

## What went wrong and how it was fixed

The process was smooth most of the time, and these problems still came up:

- **Two copies drifted apart.** I edited the design in one tool, and the second tool fell behind. The Step 6 audit caught it. Fix: pick one copy as the source of truth and compare after every round of changes.
- **Wrong facts in the draft.** The WordCamp Malaysia year, my job title and the number of steps in my timeline were all wrong at first. I caught each one by reading. Fix: treat every fact in an AI draft as unchecked until you have confirmed it.
- **Layout bugs.** An empty column on the About page, a box I did not want, and two boards that overlapped. Fix: comment on the exact spot and describe the problem in one line.
- **The build tool could not run on the first try.** The project’s tools were installed for my Mac, and the environment Claude works in is a different kind of computer. Claude made a scratch copy of the project in that environment, installed the matching tools there, and ran the build on the copy. My real folder was not touched.
- **A few small items are still open.** The footer spacing in the second tool is tight. The photos on the story page in the design boards are colored placeholder blocks. The real site uses my real photos. The subscribe form shows Kit’s confirmation page after signup, instead of a message on my own page.

## What I learned, and how you can do the same

You can redesign a blog without knowing how to code, as long as you stay in charge of the decisions. These are the rules that worked for me:

1. Write your important sentences yourself. Let the AI handle layout.
2. Comment on the exact spot. One comment, one change.
3. Point the AI at a live page you like and say what must stay the same.
4. Check every fact about yourself. Dates, titles and numbers are the most likely to be wrong.
5. Ask for an audit when you have two copies of anything.
6. Work on a branch, which is a draft copy, so the live site is never at risk.
7. Test on your own computer first, and publish only when you are happy.

If you want to try this on your own blog, the order is the same as in this post: ask for a first draft, fix it with comments, design the post pages, connect your signup form, check the copies against each other, move the design into your real site on a branch, and test it locally.

I will update this post when the new design goes live. If you want more detail on any step, such as the exact comments I left or how the build check works, tell me which one.
