---
title: "ChatGPT video editor for your own footage via MCP"
description: Edit videos with ChatGPT by connecting it to Vyra over MCP. ChatGPT reads your transcript, cuts the timeline, adds captions, and exports, all from the chat.
updated: '2026-12-16'
category: product
reels:
  - DajEylHSiz8
  - DY_kJF4uI9-
---

**Connect ChatGPT to Vyra over MCP to edit your own footage in chat. Ask it to cut a take, add captions or export a draft. You can open the timeline in Vyra to check the result.**

The [MCP setup guide](/docs/mcp) lists the tools ChatGPT can use. [Vyra runs the edit on its servers](/blog/vyra-mcp-v2), so you can close the editor tab.

ChatGPT is good at planning and writing. It has no timeline to cut on. Vyra is the video editor it drives.

## Can ChatGPT edit videos?

Yes, when it is connected to a video editor. ChatGPT alone can write a script or a shot list, and it has no timeline and no way to export a finished edit. With Vyra connected, it makes the cuts itself.

| | ChatGPT alone | ChatGPT with Vyra |
| --- | --- | --- |
| Knows what is in your footage | Not reliably | Yes, every clip is transcribed and described on upload |
| Cuts and trims clips | No | Yes, on a multi-track timeline |
| Captions | Script text only | Styled, word-timed captions on the video |
| Music | Suggestions only | Adds a track and cuts to the beat |
| Exports a finished video | No | Yes, up to 4K |

See [what ChatGPT can do with your video](/answers/can-chatgpt-edit-videos) for a three-cut example and a checklist of footage to bring.

## How it works

1. Add the Vyra MCP server. On the web, go to `https://chatgpt.com/plugins`, click the plus button, then "Add custom MCP server". Name it `Vyra`, enter `https://api.usevyra.com/mcp` under Connection, set authentication to OAuth, and select "Create as a plugin". Install it and sign in to Vyra when the OAuth window opens. For Codex, including in the ChatGPT desktop app, run these instead.

   ```
   codex mcp add vyra --url https://api.usevyra.com/mcp
   codex mcp login vyra
   ```

2. Ask the agent to open a project or create one. Nothing has to stay open on your side. The agent edits on Vyra's servers, and the project shows up in the web and iPhone apps whenever you want to look.
3. Upload your footage. Each clip gets transcribed and described.
4. Tell ChatGPT what to make. Length, platform, keep, cut, captions, music.
5. Watch the timeline update. Ask for a read-back, then fix one thing at a time.

## What you can ask for

| You say | ChatGPT does in Vyra |
| --- | --- |
| "What's in this project?" | Lists clips with scene summaries |
| "Write a 60-second script from the best lines, then cut to it" | Scripts from the transcript, then assembles |
| "Caption everything word by word, white, above center" | Generates styled captions |
| "Put the screen recording top right while I talk about the prompt" | Places a picture-in-picture |
| "Cut to the beat of the attached track" | Lands cuts on the beats |
| "Export a 9:16 and a 1:1 version" | Renders both |

## Prompts to paste

```
Connect to my Vyra project "product demo". Summarize the footage, then propose a 30-second TikTok: hook in the first 2 seconds, one clean demo, one result shot. Wait for my OK before you edit.
```

```
Build the cut as planned. Remove pauses over half a second, filler words, and retakes. Add word-by-word captions, bold, white, slightly above center. No music. Read the timeline back with start and end times.
```

```
This project has ten takes of the same talking head. Keep the best take of each point, in the order I filmed them, target 45 seconds. Add 3-5 word captions and a lo-fi track at 25%. Export 1080x1920.
```

## Compared to the usual way

| | Traditional editor | ChatGPT with a passthrough integration | ChatGPT with Vyra |
| --- | --- | --- | --- |
| ChatGPT's role | None | Forwards your prompt to the vendor's AI | Plans and executes with real editing tools |
| Sees the footage | No | No | Transcripts, scene descriptions, frames |
| Where you work | The app | The app plus ChatGPT | ChatGPT, nothing else open |
| Cost | App subscription | App plus ChatGPT | Vyra MCP plan plus the ChatGPT plan you already have |

## Limits

- ChatGPT edits what you uploaded. Vyra doesn't generate footage.
- ChatGPT sometimes says a step is done early. Ask it to read the timeline back.

## Pricing

| Plan | Price | AI | Export |
| --- | --- | --- | --- |
| MCP Starter | $24/mo | Bring your own Claude, ChatGPT, or Cursor subscription | Up to 1440p |
| MCP Pro | $65/mo | Bring your own subscription | Up to 4K |
| Vyra AI Starter | $54/mo | Built-in AI, no external subscription needed | Up to 1440p |
| Vyra AI Pro | $129/mo | Built-in AI | Up to 4K |

3-day free trial, then plans from $24/mo. See /pricing for the full breakdown.

## FAQ

**Can I use my existing ChatGPT account?**
Yes. That's what the MCP plans are for.

**Is this the same as CapCut's Codex integration?**
No. That one only makes a draft inside CapCut. Vyra gives ChatGPT the full editing toolset, and it works with Claude and Cursor too.

**Can I switch between ChatGPT and Vyra's built-in agent?**
Yes. Same project, same timeline.

## Sources

Checked December 16, 2026.

- [Vyra’s MCP documentation](/docs/mcp) lists ChatGPT as a client and covers clip timing, text, captions and export.
- [Caleb’s server update](/blog/vyra-mcp-v2) explains how an agent can open a project and edit it without a browser tab staying open.

## Related

- /answers/can-chatgpt-edit-videos
- /tutorials/connect-chatgpt
- /agentic-video-editor
- /mcp
- /docs/mcp
- /prompts/how-to-prompt-vyra
- /compare/vyra-vs-descript
