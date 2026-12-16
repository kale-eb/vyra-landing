---
title: "Claude video editor for your own footage via MCP"
description: Edit videos with Claude by connecting Vyra to Claude Desktop, Claude Code, or claude.ai over MCP. Claude sees your clips, cuts the timeline, and exports.
updated: '2026-12-16'
category: product
example: https://www.instagram.com/reel/DZumPohtfW8/
reels:
  - DZumPohtfW8
  - DaAb0QFNvk0
newsletter:
  - vyra-is-live
---

**Connect Claude to Vyra over MCP to edit your own footage in chat. Ask it to cut a take, add captions or export a draft. You can open the timeline in Vyra to check the result.**

The [MCP setup guide](/docs/mcp) lists the tools Claude can use. [Vyra runs the edit on its servers](/blog/vyra-mcp-v2), so you can close the editor tab.

Claude on its own can't open a video file. Vyra gives it a video editor to work in. We shipped the connector in May 2026.

## Can Claude edit videos?

Yes, when it is connected to a video editor. Claude alone can plan an edit and write the script, and it has no timeline and no way to export. With Vyra connected, it makes the cuts itself.

| | Claude alone | Claude with Vyra |
| --- | --- | --- |
| Knows what is in your footage | No | Yes, every clip is transcribed and described on upload |
| Cuts and trims clips | No | Yes, on a multi-track timeline |
| Captions | Script text only | Styled, word-timed captions on the video |
| Music | Suggestions only | Adds a track and cuts to the beat |
| Motion graphics | Descriptions only | Builds and places them |
| Exports a finished video | No | Yes, up to 4K |

The longer answer is in [can Claude edit videos](/answers/can-claude-edit-videos).

## How it works

1. Add the Vyra MCP server. In Claude Code, run the commands below. The second one opens a sign-in window for Vyra. In Claude Desktop or on claude.ai, go to Customize > Connectors, click "+ Add", then "Add custom connector". Name it `Vyra`, enter `https://api.usevyra.com/mcp`, and click Continue. Review the detected sign-in, click Continue, choose "Sign in now", and click Add.

   ```
   claude mcp add --transport http Vyra https://api.usevyra.com/mcp
   claude mcp login Vyra
   ```

2. Ask the agent to open a project or create one. Nothing has to stay open on your side. The agent edits on Vyra's servers, and the project shows up in the web and iPhone apps whenever you want to look.
3. Upload your footage. Every clip gets transcribed and described.
4. Tell Claude what to make. Ask for a plan first if the footage is long.
5. Claude uses the editing tools. Add, trim, split, captions, masks, motion graphics, effects, export.
6. Check frames or read the timeline back, then fix one thing at a time.

Before exporting, use the [Claude edit-review checklist](/how-to/review-ai-video-edit-with-claude). It separates the clip order and text Claude can inspect from the motion and audio you need to watch and hear yourself.

## What you can ask for

| You say | Claude does in Vyra |
| --- | --- |
| "Summarize what's in this project" | Lists clips with scene summaries and durations |
| "Propose a 45-second structure, then wait" | Returns a timestamped plan you can edit in text |
| "Build it, straight cuts, no captions" | Assembles the rough cut |
| "Add phrase captions and make 'never again' big and yellow" | Generates captions with word-level emphasis |
| "Show me frames at 0:05 and 0:30" | Captures the canvas so you can check placement |
| "Export for TikTok" | Renders 1080x1920 |

## Prompts to paste

```
Connect to my Vyra project "commission reveal". List every clip with a one-line description. Then propose a 40-second Reel: open on the canvas coming out of the box, three painting moments, end on the finished piece. Wait for my OK.
```

```
Build the rough cut as planned. Cut every pause over 0.4 seconds and every retake, keep the last attempt of each line. Add 3-5 word captions, bold white, lower third. Add a calm piano track at 25% under my voice. Then read the timeline back with timestamps.
```

```
Look at the reference video attached to the project. In three lines, tell me its cut rhythm, caption style, and how the music behaves. Then apply those three things to my footage without changing my order of points.
```

## Compared to the usual way

| | Traditional editor | Claude with a passthrough integration | Claude with Vyra |
| --- | --- | --- | --- |
| Claude's role | None | Forwards your prompt to the vendor's AI | Plans and executes the edit with real tools |
| Sees the footage | No | No | Transcripts, scene descriptions, frames |
| Where you work | The app | The app plus Claude | Claude on desktop or phone, nothing else open |
| Cost | App subscription | App plus Claude | Vyra MCP plan plus the Claude plan you already have |

## Limits

- Claude edits footage you uploaded. It doesn't generate clips.
- Claude may say a step is done before it is. Ask for the timeline read-back.

## Pricing

| Plan | Price | AI | Export |
| --- | --- | --- | --- |
| MCP Starter | $24/mo | Bring your own Claude, ChatGPT, or Cursor subscription | Up to 1440p |
| MCP Pro | $65/mo | Bring your own subscription | Up to 4K |
| Vyra AI Starter | $54/mo | Built-in AI, no external subscription needed | Up to 1440p |
| Vyra AI Pro | $129/mo | Built-in AI | Up to 4K |

3-day free trial, then plans from $24/mo. See /pricing for the full breakdown.

## FAQ

**Does it work in Claude Code?**
Yes. It's one of the most tested clients. Developers use it to script batch edits.

**Can Claude see the actual video?**
It sees the transcript, the scene descriptions, and any frames you ask it to capture. That's enough to pick takes and check text placement.

**Do I still need a Vyra AI plan?**
No. MCP plans are for people bringing their own Claude. Vyra AI plans include a built-in agent.

## Sources

Checked December 16, 2026.

- [Vyra’s MCP documentation](/docs/mcp) lists Claude as a client and covers clip timing, text, captions and export.
- [Caleb’s server update](/blog/vyra-mcp-v2) explains how an agent can open a project and edit it without a browser tab staying open.

## Related

- /answers/can-claude-edit-videos
- /agentic-video-editor
- /answers/video-editors-that-integrate-with-llms
- /for/developers
- /mcp
- /docs/mcp
- /prompts/how-to-prompt-vyra
