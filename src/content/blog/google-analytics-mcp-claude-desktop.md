---
title: 'I connected Google Analytics to Claude Desktop with Google’s official MCP server'
description: 'I set up Google’s official Analytics MCP server on my Mac and connected it to Claude Desktop. A blocked login, a stuck Terminal, and one extra brace slowed me down.'
pubDate: 'Dec 09 2026'
category: 'work-systems'
heroImage: '../../assets/google-analytics-mcp-claude-desktop.webp'
---

I wanted to ask questions about my Google Analytics data in a chat instead of opening reports and clicking through menus. Google publishes an [official Analytics MCP server](https://developers.google.com/analytics/devguides/MCP), so I set it up on my Mac and connected it to Claude Desktop. The setup took longer than I expected, and most of the time went into fixing small problems.

I did not do this alone. Whenever I could not understand a step or an error, I asked Muse for help. Muse broke the setup into clear steps and gave me the exact code to run in Terminal. I ran the code, pasted the output back, and we fixed one problem at a time.

TL;DR:

- Google’s official Analytics MCP server runs on your own computer, not inside a hosted chat app.
- The first login failed because Google blocks Analytics access through the shared gcloud login.
- A stray brace in a config file and one vague prompt caused the last two problems.

## Start with the right expectation

The official server is a local [Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/draft/getting-started/intro) server. It runs on your computer and works with apps such as Claude Desktop, Claude Code, and Cursor. Search Console is a separate problem because Google does not publish an official Search Console MCP server. I left Search Console for another day and set up Analytics first.

You need [Python](https://www.python.org/downloads/macos/), [`pipx`](https://pipx.pypa.io/latest/how-to/install-pipx.html), and the [Google Cloud CLI](https://docs.cloud.google.com/sdk/docs/install-sdk) (`gcloud`) on your computer. I checked the versions in Terminal before I started. One tool was missing from my PATH at first, which Terminal reported as `command not found`. I fixed the install, ran the version check again, and moved on once all three tools answered.

## Create the Google Cloud project

The server reads data through the [Google Analytics Admin API](https://developers.google.com/analytics/devguides/config/admin/v1) and the Google Analytics Data API, so it needs a Google Cloud project with both APIs turned on.

```bash
gcloud auth login
gcloud projects create YOUR_PROJECT_ID --name="Analytics MCP"
gcloud config set project YOUR_PROJECT_ID
gcloud services enable analyticsadmin.googleapis.com analyticsdata.googleapis.com
```

Replace `YOUR_PROJECT_ID` with your own project ID. The account you log in with also needs access to the Analytics properties you want to query.

## Create your own OAuth client

The server uses [Application Default Credentials](https://cloud.google.com/docs/authentication/application-default-credentials), or ADC. My first ADC login used the shared gcloud login, and Google blocked it with a short message: “This app is blocked.”

That block is expected. Google does not allow Analytics access through that shared login, so you need your own OAuth client:

1. Open your project in [Google Cloud Console](https://console.cloud.google.com).
2. Go to **APIs & Services** and open the OAuth consent screen.
3. Set the audience to External and add your own account as a test user.
4. Go to **Credentials** and create an OAuth client ID.
5. Select Desktop app as the application type.
6. Download the client JSON file.

Keep that file private. Do not paste its contents into a chat, a blog post, or a screenshot.

## Log in with the client file

With the client file in Downloads, run the ADC login again. This version points gcloud at your own client and asks for read-only Analytics access:

```bash
gcloud auth application-default login \
  --client-id-file="$(ls -t ~/Downloads/client_secret*.json | head -1)" \
  --scopes="https://www.googleapis.com/auth/analytics.readonly,https://www.googleapis.com/auth/cloud-platform"
```

The wildcard picks the newest matching file in Downloads, so you do not need to type the full filename. A browser window opens for sign-in. When it finishes, Terminal prints a “Credentials saved to file” line. Wait for that line. It is the sign that the ADC key exists.

Then set the quota project:

```bash
gcloud auth application-default set-quota-project YOUR_PROJECT_ID
```

My first run of this command failed because the ADC key had not been saved yet. Logging in to gcloud and saving ADC credentials are two separate steps, and I had only done the first one. After the ADC login finished, the quota command worked. It asked me to enable one more API on the project, I confirmed, and it completed.

One more thing bit me here. The old blocked login was still running in Terminal, waiting for a sign-in that would never finish. Every command I typed went into that waiting process, so Terminal looked dead. A screenshot made the cause obvious. Pressing `Control+C` stopped the waiting login, the prompt came back, and commands ran again. If Terminal ignores you, check whether an old process is still holding it.

## Add the server to Claude Desktop

Claude Desktop reads [local MCP servers](https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop) from `claude_desktop_config.json`. I could not find the edit option in the settings, so I opened the file from Terminal:

```bash
open -e "$HOME/Library/Application Support/Claude/claude_desktop_config.json"
```

My file already had other settings in it, so I added an `mcpServers` entry at the top level and left the rest alone:

```bash
"mcpServers": {
  "analytics-mcp": {
    "command": "/path/to/pipx",
    "args": ["run", "analytics-mcp"],
    "env": {
      "GOOGLE_APPLICATION_CREDENTIALS": "/path/to/application_default_credentials.json",
      "GOOGLE_CLOUD_PROJECT": "YOUR_PROJECT_ID"
    }
  }
}
```

Run `which pipx` in Terminal and use the full path it prints. Claude Desktop does not always see the same PATH as Terminal, and a bare `pipx` command can fail for that reason alone.

My first edit broke the file. I pasted the block with an extra opening brace, and Claude Desktop refused to load its settings, pointing at line 3. Printing the first lines of the file in Terminal showed the bad line at once. I removed it and inserted the block with a small script that reads and writes JSON properly. That worked better than fixing braces by hand.

After saving the file, quit Claude Desktop fully and open it again. The first start takes a while because `pipx` downloads and installs the [`analytics-mcp` package](https://pypi.org/project/analytics-mcp/).

## Ask for the tool by name

My first test prompt asked Claude to list my Analytics accounts. Claude opened Google Analytics in its built-in browser and asked me to sign in there. The MCP server was running fine. Claude had picked the wrong tool.

The server log confirmed it:

```bash
tail -50 ~/Library/Logs/Claude/mcp-server-analytics-mcp.log
```

The log said the server had started and connected, and Claude had received the tool list. So I started a new chat and named the tool in the prompt:

> Use the analytics-mcp tool `get_account_summaries` to list my Google Analytics accounts and properties. Do not use the browser or web search.

That worked. Claude called the tool and listed my accounts and properties.

## What to watch for

The OAuth app I created is in Testing mode. Google can expire that login after about seven days, so the ADC login may need a rerun. The commands stay the same.

The login also uses a read-only scope. The connection can read reports, and it cannot change anything in the account. For asking questions about traffic, read-only is the right level of access.

None of the failures in this setup came from the server itself. A blocked shared login, a waiting Terminal process, one extra brace, and a prompt that left room for the browser cost me the time. Each fix was small once I could see the actual error.

## Update, 20 December 2026: the permanent fix for the seven-day expiry

Eleven days after I published this post, the login expired and the browser sign-in got blocked. Adding myself as a test user did not help. In Testing mode, Google expires the login after about seven days for everyone, test users included.

The fix was moving my OAuth app from Testing to Production. I did not need full Google verification for personal use. I only needed a homepage link and a privacy policy link on the Branding page.

1. In Google Cloud Console, I opened the project that holds my Desktop OAuth client, then **Google Auth Platform** and **Branding**.
2. I added my homepage, a [privacy policy page](https://iamnishat.wordpress.com/privacy-policy/) I published for this tool, and the matching authorized domains, then saved. Google’s [OAuth app branding guide](https://support.google.com/cloud/answer/15549049) lists what each field needs.
3. Under **Audience**, I clicked **Publish app**. The status changed to **In production**.
4. I signed in one last time with the same ADC command from this post, using my downloaded client file. Google showed an unverified-app warning, which I expected for my own personal app, and I continued through it.
5. I set the quota project again, restarted Claude Desktop, and asked it to list my accounts with the `get_account_summaries` tool. It worked.

One thing nearly stopped me. My client file was no longer in the top level of Downloads, so my first sign-in attempt ran without it and Google blocked it. I found the file in a subfolder with a quick `find` search in Terminal and used its full path in the command.

Now the login should stay valid. It can still break if I revoke access, change my Google password, or leave it unused for about six months. The weekly sign-in is gone.
