---
title: Edit videos from Cursor
description: Add Vyra as an MCP server in Cursor and its agent can cut, caption, and export your footage from the IDE, one video or a batch.
updated: 2026-10-29
category: product
reels:
  - DY4pVwtu3KD
  - DZumPohtfW8
---

**Cursor's agent can edit video once you add Vyra as an MCP server. It gets the editing tools, reads your transcripts and scene descriptions, and builds timelines on Vyra's servers, with no editor tab to keep open. Good for batch captioning, scripted cutdowns, and demo videos made from the same repo you ship from.**

Cursor is where developers already run agents. Vyra makes video one more thing those agents can do, with real footage and a real timeline.

## How it works

1. Add the Vyra MCP server to `.cursor/mcp.json` in your project, or `~/.cursor/mcp.json` for every project. The URL is `https://api.usevyra.com/mcp`. It uses Streamable HTTP with OAuth 2.1 and PKCE, and metadata is at `https://api.usevyra.com/.well-known/oauth-authorization-server`. Then open Customize in Cursor's sidebar, make sure Vyra is turned on, and sign in when asked.

   ```json
   {
     "mcpServers": {
       "Vyra": {
         "url": "https://api.usevyra.com/mcp"
       }
     }
   }
   ```

2. Ask the agent to open a project or create one. Nothing has to stay open on your side. The agent edits on Vyra's servers, and the project shows up in the web and iPhone apps whenever you want to look.
3. Upload your footage. Clips get transcribed and described.
4. In the Cursor agent, describe the edit or write a task that loops over projects.
5. The agent uses the editing tools. Add, trim, split, captions, masks, motion graphics, effects, export, plus templates, styles, and presets.
6. Ask for a timeline read-back or frames to check.

## What you can ask for

| You say | Cursor's agent does in Vyra |
| --- | --- |
| "List every project and how many clips each has" | Reads your workspace |
| "Cut the screen recording to the moments where the terminal output changes" | Uses scene analysis to find the cuts |
| "Add phrase captions to all ten demo clips in the same style" | Batches captions across projects |
| "Put the app logo bottom right whenever I say the product name" | Times an overlay to the transcript |
| "Reframe the 16:9 recording to 9:16 and follow the cursor" | Tracks a mask and resizes the canvas |
| "Export each one at 1080x1920 and report the file names" | Renders and reports |

## Prompts to paste

```
Connect to my Vyra project "release demo v2". List the clips. Then cut a 45-second walkthrough: open on the terminal command, show the UI change, end on the deployed page. Remove all pauses and my false starts. No captions yet.
```

```
For every project whose name starts with "changelog-", add word-by-word captions in white above center, add a lower third with "@usevyra" for the first 4 seconds, and export 1080x1920. List what you exported.
```

```
This is a 12-minute screen recording with voiceover. Find every moment I say "for example" and build a 60-second highlight from the 10 seconds after each one. Straight cuts, 3-5 word captions.
```

## Compared to the usual way

| | Traditional editor | Template AI tool | Cursor with Vyra |
| --- | --- | --- | --- |
| Fits a dev workflow | No | No, web UI only | Yes, agent tasks in the IDE |
| Batch across many videos | One at a time | Rarely | Loop in a single task |
| Uses your real recordings | Yes | Often stock or generated | Yes |
| Fine control | Full | Limited | Full timeline when you want it |

## Limits

- Vyra edits uploaded footage. It doesn't generate video.
- Agents can claim a step is done early. Ask for a timeline read-back in the task.

## Pricing

| Plan | Price | AI | Export |
| --- | --- | --- | --- |
| MCP Starter | $24/mo | Bring your own Claude, ChatGPT, or Cursor subscription | Up to 1440p |
| MCP Pro | $65/mo | Bring your own subscription | Up to 4K |
| Vyra AI Starter | $54/mo | Built-in AI, no external subscription needed | Up to 1440p |
| Vyra AI Pro | $129/mo | Built-in AI | Up to 4K |

3-day free trial, then plans from $24/mo. See /pricing for the full breakdown.

## FAQ

**Which model does the editing?**
Whatever model Cursor is running. Vyra provides the tools and the footage context.

**Can I run this in CI?**
The server has been headless since October 2026, so an agent can create projects, edit, and export with no browser open, including agents running in the cloud. It signs in with OAuth, so the client completes that sign-in once.

**Is Cursor different from Claude Code here?**
Same server, same tools. Claude Code registers it with `claude mcp add --transport http Vyra https://api.usevyra.com/mcp`.

## Related

- /answers/video-editors-that-integrate-with-llms
- /for/developers
- /mcp
- /docs/mcp
- /claude
- /agentic-video-editor
- /formats/app-walkthrough
