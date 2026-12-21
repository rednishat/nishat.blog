---
title: 'I gave my five AI assistants one shared brain. Here is how you can do it too.'
description: 'I use Muse, Claude, ChatGPT, Grok, and Gemini. Here is the simple Notion system I built so all five share one memory, step by step, with copy-paste prompts.'
pubDate: 'Dec 21 2026'
category: 'work-systems'
heroImage: '../../assets/shared-brain-for-my-ai-assistants.webp'
---

I use Muse, Claude, ChatGPT, Grok, and Gemini. Each one is good at different work, and each one forgets what the others know. I told Claude about a project on Monday, and on Tuesday ChatGPT knew nothing about it, so I copy-pasted the same background into chat after chat. I was the messenger between my own assistants, so I built them one shared brain in Notion. This post shows you how to build yours, step by step, with prompts you can copy and paste.

**TL;DR**

- I use five AI assistants, and none of them knew what the others had done.
- I fixed this with one Notion page that all five can read and write.
- Muse and Claude save a short note about my day every night, and the other three save on days I use them.
- The next day, every assistant reads the notes before it starts work.
- You need Notion, at least two AI assistants, and about 30 minutes.

## The idea, in plain words

Think of a notebook on a table. Five people share the notebook.

Every night, each person writes one page. The page says what happened that day, what was decided, and what is still open. The next morning, everyone reads the new pages before starting work.

My notebook is a Notion page. My five people are AI assistants.

That is the whole system. There is no code. There is no server. If you can copy and paste, you can build this.

![My Shared Brain page in Notion, with the rules for all five assistants at the top](../../assets/shared-brain-notion-page.webp)

## What you need before you start

You need three things:

1. A free Notion account.
2. At least two AI assistants. I use five, but two is enough to start.
3. Assistants that can connect to Notion. Most big ones can. I explain each one below.

One honest note. Menus change often, and some features need a paid plan. If a button name in this post does not match your screen, look for a similar name. The idea stays the same.

## Step 1: Create the notebook in Notion

First, create the place where the notes will live.

1. Open Notion and create a new page.
2. Name the page **Shared Brain**.
3. At the top of the page, write these rules in your own words:
   - One note per assistant per day.
   - Never write passwords, codes, or payment details here.
   - If two notes disagree, the newer note wins.
   - My own notes win over every assistant note.
4. Inside the page, type `/database` and choose **Table**. Name it **Daily Context Log**.

Now set up the table columns. A table in Notion is like a simple spreadsheet. Each row is one note.

Your table needs four columns:

- **Name** — the title of the note, for example `2026-12-17 — Claude`.
- **Date** — the day the note is about.
- **Source** — who wrote it. Make this a **Select** column and add one option per assistant, plus one for yourself.
- **Topics** — a short list of what the note covers.

That is all. Do not add more columns. Simple is better here.

![The Daily Context Log table with dated entries from Muse, Claude, ChatGPT, Grok, and Gemini](../../assets/shared-brain-daily-context-log.webp)

## Step 2: Connect each assistant to Notion

Each assistant needs permission to read and write in Notion. This permission step is called connecting. You do it once per assistant.

The exact clicks differ a little. The pattern is always the same. Open the assistant's settings, find **Connectors** or **Connected Apps**, choose **Notion**, sign in, and approve access to your workspace.

Here is what I did for each of mine:

**Claude:** Settings, then Connectors, then Notion. Sign in and approve.

**ChatGPT:** Settings, then Connectors or Apps, then Notion. Sign in and approve. On some plans, custom connectors need a setting turned on first. If you do not see Notion, check your plan.

**Grok:** Connect apps, then add Notion as a custom connector. Grok asks for a server address. Paste this address: `https://mcp.notion.com/mcp`. Then sign in and approve.

**Gemini:** This one took me the longest, so read carefully. On a computer, open gemini.google.com. Go to Settings, then Connected Apps. Under Custom apps, click **Add a custom app**. Paste this address: `https://mcp.notion.com/mcp`. Click Next and sign in to Notion. If a dialog opens again with an empty checkbox, tick the checkbox and click Connect a second time. That second click is the step most people miss.

![Gemini connected to Notion MCP as a custom app, showing the Disconnect button](../../assets/shared-brain-gemini-notion-connector.webp)

**Muse:** I connected Notion in Muse's connector settings and approved access to my workspace.

A word you will see in these steps is **MCP**. You do not need to understand it deeply. MCP is a standard way for an AI assistant to use another app, like Notion. When an assistant asks for an MCP server address, it is asking where to knock. For Notion, the address is the one above.

### Test the connection

Do not skip this test. In each assistant, type this:

```
Using Notion, search for "Shared Brain" and tell me the page title.
```

If the assistant finds your page, the connection works. If it says it cannot, reconnect and approve access again. Fix one assistant at a time.

## Step 3: Give each assistant the save prompt

Now each assistant needs instructions. I call this the save prompt. You paste it once, and later you turn it into a nightly task.

Copy this prompt. Change the assistant name and the time to match yours:

```
Save today's context to my Shared Brain in Notion.

Find the "Shared Brain" page and its "Daily Context Log" database.
Check if a note titled "YYYY-MM-DD — [Assistant Name]" already exists for today. If it exists, update it. If not, create it. Never create a second note for the same day.

Set these properties:
- Name: YYYY-MM-DD — [Assistant Name]
- Date: today
- Source: [Assistant Name]
- Topics: a short comma-separated list

Write the note with exactly these four sections:
## What happened
## Decisions
## Facts and preferences learned
## Open threads

Base the note on my conversations with you today. If it was a quiet day, write a short note that says so. Mark anything unverified as unverified. Never include passwords, tokens, codes, or payment details.

After saving, reply with the Notion link only.
```

Run this prompt once by hand in each assistant. Click **Allow** if the assistant asks permission. Then open Notion and check that the note is really there. Trust, but verify. I check from a second assistant, because one assistant saying "done" is not proof.

![One saved entry open in Notion, showing the date, source, topics, and the four sections](../../assets/shared-brain-grok-entry.webp)

### A special note for Gemini

Gemini has a limit on how many actions it can take in one run. My first long prompt failed. Gemini searched, read, and then ran out of actions before it could write.

The fix is a shorter prompt that skips the searching. For that, Gemini needs your database ID. Ask any connected assistant: "What is the data source ID of my Daily Context Log database?" Then use this short version for Gemini:

```
Using Notion, save my context for the day that just ended. Do not search first.

Query the Daily Context Log data source [YOUR-DATABASE-ID] for a page titled "YYYY-MM-DD — Gemini" using that date. If it exists, update it. Otherwise create it in that data source.

Properties: Name "YYYY-MM-DD — Gemini", Date that date, Source Gemini, Topics a short comma-separated list.
Body, exactly four sections: ## What happened / ## Decisions / ## Facts and preferences learned / ## Open threads. Base it on my conversations with you today. Quiet day means a brief entry. Mark unverified items unverified. Never include passwords, tokens, codes, or payment details.

After saving, reply with the Notion link only. Do not read the other assistants' entries in this run.
```

Also open Gemini's connector settings for Notion and set the write actions to **Always allow**. If you do not, the nightly run may stop and wait for you to click Allow while you sleep.

## Step 4: Give each assistant the read prompt

Saving is half the system. Reading is the other half.

Use this prompt when you want an assistant to catch up:

```
Catch up on my Shared Brain in Notion. Do not search first.

Query the Daily Context Log data source [YOUR-DATABASE-ID] and find the newest entry from each assistant. Fetch only those pages, nothing else.

Then reply with a short summary:
- One line per assistant: their date and the main thing they reported.
- Then "New for me:" followed by any facts, decisions, or open threads that change what you know about me or my work.
- If an assistant has no entry for the most recent date the others have, say so in one line.

Do not create or update any pages in this run.
```

Keep the read prompt separate from the save prompt. One job per run. That is what keeps Gemini under its limit, and it makes every assistant more reliable.

## Step 5: Make it run every night

Now turn the save prompt into a scheduled task in each assistant. Most assistants have a scheduled tasks or automations feature. Create one task per assistant, set it to run daily, and paste the save prompt.

Stagger the times. If all five write at the same minute, later ones cannot read earlier ones. My order looks like this, in my time zone:

- Muse at 11:08pm
- Claude at 11:30pm
- ChatGPT at 11:50pm
- Grok at 12:10am
- Gemini at 12:30am

Two details matter here:

1. Grok and Gemini run after midnight. Their prompt must say "the day that just ended", so the note gets yesterday's date.
2. Pick times when you are usually done working. A note saved at 9pm misses your 10pm decisions.

If your assistant has no scheduled tasks, run the save prompt by hand at the end of your day. It takes one minute. The system still works.

One honest note from my own use: Muse and Claude are my daily pair. I do not use ChatGPT, Grok, or Gemini every day, so a missing note from one of those three usually means a quiet day, not a broken setup. Do not chase a note from an assistant you never opened.

## The rules that keep it clean

These rules saved me from a messy notebook:

- **One note per assistant per day.** Update the note. Never create a second one.
- **Four sections, always the same.** What happened, Decisions, Facts and preferences learned, Open threads.
- **No secrets, ever.** No passwords, no codes, no payment details. This notebook is shared. Treat it that way.
- **Newer wins.** If two notes disagree, believe the newer one. If your own note disagrees with an assistant, your note wins.
- **Mark guesses as guesses.** If an assistant is not sure, it writes "unverified". A confident wrong note is worse than no note.

## Problems I hit, and the fixes

**Gemini said it could not connect.** It was connected. The screenshot showed a Disconnect button and a list of actions. That only appears after a successful connection. Test with the search prompt before you change anything.

**Gemini showed "I encountered an error. Could you try again?"** The prompt was too long and hit the action limit. The short prompt with the database ID fixed it.

**Gemini kept saying "I'm having a hard time fulfilling your request."** The chat had too many failed actions in its history. I started a fresh chat, picked Notion with the @ menu, and waited a few minutes between runs.

**An assistant said "saved" but nothing was in Notion.** This is why I verify from a second assistant. Check the database yourself for the first few nights.

**One assistant missed a night.** It happens. On 17 December, my ChatGPT entry never appeared while the other four saved theirs. I checked again the next morning and it was still missing. The read prompt reports the gap in one line, so I notice it the next morning.

## Start smaller than I did

You do not need five assistants. Start with two.

Connect both to Notion. Create the page and the table. Run the save prompt by hand tonight. Tomorrow, run the read prompt in the other assistant and see if it knows what happened.

If that works, add the schedule. Then add more assistants, one at a time, and test each one before you trust it.

## What changed for me

I stopped being the messenger between my assistants.

Claude's first note carried facts my other assistants did not have, including a release email and a pending media kit. I did not copy that information anywhere. It was in the notebook the next morning, and every assistant could read it.

The system is not magic. It is a notebook, five writers, and a nightly habit. That is why it works, and that is why you can build it too.

## What next

The daily notebook is the base. It is not the end.

[Ross Morsali suggested the next layers](https://x.com/rossmorsali/status/2133162613030768949), and my Grok suggested the same things on its own. When two people point at the same gaps, I listen.

<blockquote class="twitter-tweet"><a href="https://x.com/rossmorsali/status/2133162613030768949"></a></blockquote>
<script async src="https://platform.twitter.com/widgets.js" charset="utf-8"></script>

Here is the plan, in plain words. On 19 December, I added the first two:

- **A memories database.** Daily notes get old. Some facts should stay current forever, like my role, my preferences, and the people I work with. I seeded mine with eight facts I do not want to repeat. The daily log records what happened. Memories record what is still true.
- **An operating guide.** One short page of standing rules. Every assistant reads it first, so each one knows how to use the brain, not just what is in it. Where notes go. What never goes in. Whose note wins when two notes disagree. Mine also says nothing goes out without my approval of the exact draft.

The rest is still ahead of me:

- **A project status list.** Open threads should not stay buried in daily notes. Long-running work gets its own row with a status, an owner, a next step, and a deadline.
- **A decision log.** Big decisions get their own dated entry with the reasoning. Months later, I can see what I decided and whether it still holds.
- **A weekly summary.** One short page per week that rolls up all the daily notes. Less noise. One clear picture of where things stand.

Project status is next, when I am ready for it. The daily log stays as it is. It is the record of what happened each day. The new layers hold what remains true after the day ends.

If you are building your own shared brain, do not start here. Start with the notebook. Add layers only when you feel the gap they fill.

## Related reading

This is part of how I connect my tools instead of copy-pasting between them. I wrote about two earlier pieces of the same habit:

- [I replaced the paid part of Lately with a Telegram bot](https://nishat.blog/i-replaced-the-paid-part-of-lately-with-a-telegram-bot/)
- [I connected Google Analytics to Claude Desktop with Google's official MCP server](https://nishat.blog/google-analytics-mcp-claude-desktop/)
