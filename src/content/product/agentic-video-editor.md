---
title: Agentic video editor that edits the footage you filmed
description: Vyra is an agentic video editor. Upload your clips and describe the video. An AI agent plans the cut, builds it on a real timeline, and takes corrections.
updated: 2026-12-04
category: product
example: https://www.instagram.com/reel/DajEylHSiz8/
reels:
  - DajEylHSiz8
  - DZwM74ytJxF
  - DZumPohtfW8
facts:
  - "What it is: A video editor where an AI agent does the editing on your own footage"
  - "Where the agent runs: Vyra's built-in chat, or Claude, ChatGPT and Cursor over MCP"
  - "Platforms: Web, iPhone and Android"
  - "Price: 3-day free trial on the web, then plans from $24/mo"
---

**Vyra is an agentic video editor. You upload the footage you filmed and describe the video you want. An AI agent reads the transcripts and scene descriptions, plans the cut, builds it on a real timeline, and changes it when you ask. You can open that timeline and move a cut yourself at any point.**

An agentic video editor is one where the AI does the editing work. You give it a brief with several steps, it carries them out on your clips, and then it takes a correction like "make the middle shorter" without starting over. The longer definition is in [what is an agentic video editor](/answers/what-is-an-agentic-video-editor).

## How it works

1. Upload your clips. Vyra transcribes every word with timestamps and writes a description of every scene.
2. Give the agent a brief. Length, platform, what to keep, what to cut, how captions and music should behave.
3. The agent proposes a plan if you ask for one. You can edit the plan in text before anything is cut.
4. The agent builds the timeline. It picks takes, removes pauses, adds captions, music and graphics.
5. Correct it one line at a time. "Tighter in the middle." "Swap the opening clip." "Move the caption under my chin."
6. Open the timeline if you want to. Export up to 4K.

## What makes Vyra agentic

| What an agent needs | How Vyra does it |
| --- | --- |
| It has to know what is in your clips | Every upload is transcribed word by word and every scene gets a written description |
| It needs real editing tools | The agent cuts, trims, splits, captions, masks, keyframes and exports on a multi-track timeline |
| It has to take corrections | A correction changes the existing edit. Nothing is rebuilt from scratch |
| You need a way to step in | Every agent edit is a normal timeline edit you can drag by hand |

## What you can ask for

| You say | The agent does |
| --- | --- |
| "Cut this 8-minute video to 60 seconds for Reels, best takes only" | Searches the transcript, removes pauses and retakes, hits the length |
| "Propose a 45-second structure, then wait" | Returns a timestamped plan you can edit before it builds |
| "Find every moment I show the canvas from above" | Searches scene descriptions and lists timestamps |
| "Add 3-5 word captions, bold white, lower third" | Places phrase captions in that style |
| "Cut the montage to the beat of this track" | Lands cuts on the beats |
| "Match the pacing and captions of the reference I attached" | Applies the reference's rhythm and text style to your footage |
| "Make the middle 10 seconds shorter without losing the demo" | Tightens that section and leaves the rest alone |

## Prompts to paste

```
Here's my brief. A 60-second vertical video from this footage. Hook with the before and after in the first 2 seconds, phrase captions where I talk, music under my voice, end on the offer. Propose the structure first and build it after I confirm.
```

```
Build the cut as planned. Remove pauses over half a second, filler words, and retakes. Keep the last attempt of each line. Then read the timeline back with start and end times.
```

```
The middle drags. Make seconds 20 to 40 about 8 seconds shorter. Keep the demo shot and the line about the price. Don't change the hook or the ending.
```

## Use the built-in agent or bring your own

Vyra has two ways to run the agent, and both edit the same project.

| | Vyra's built-in agent | Your own AI over MCP |
| --- | --- | --- |
| Where you type | The chat inside Vyra, on web, iPhone or Android | Claude, ChatGPT or Cursor |
| Which model edits | The one built into Vyra | Whatever model your client runs |
| What you pay | A Vyra AI plan | An MCP plan plus the AI subscription you already have |
| Setup | None | A few minutes, once |

Setup for each client is on its own page. See [Claude](/claude), [ChatGPT](/chatgpt), [Cursor](/cursor), or the [MCP server](/mcp) page.

## Compared to other kinds of AI video tools

| | Text-to-video generator | Editor with AI buttons | Agentic editor (Vyra) |
| --- | --- | --- | --- |
| Works on footage you filmed | No, it makes new clips | Yes | Yes |
| Who does the editing | Nobody, it renders a clip | You, with auto captions or auto cut helping | The agent, from your brief |
| Takes a multi-step brief | No | No | Yes |
| Takes corrections on the same edit | You regenerate | You fix it by hand | Yes |
| Timeline you can open | No | Yes | Yes |

If you want to compare specific products, we ranked five in [best agentic video editors](/best/agentic-video-editors).

## Limits

- The agent edits footage you uploaded. We don't generate video clips. Stock footage comes from Pexels if you ask for it.
- The agent sometimes says a step is done early. Ask it to read the timeline back.
- Taste is still yours. The agent gets you a solid cut fast, and you decide if the hook is right.

## Pricing

| Plan | Price | AI | Export |
| --- | --- | --- | --- |
| MCP Starter | $24/mo | Bring your own Claude, ChatGPT, or Cursor subscription | Up to 1440p |
| MCP Pro | $65/mo | Bring your own subscription | Up to 4K |
| Vyra AI Starter | $54/mo | Built-in AI, no external subscription needed | Up to 1440p |
| Vyra AI Pro | $129/mo | Built-in AI | Up to 4K |

3-day free trial, then plans from $24/mo. See /pricing for the full breakdown.

## FAQ

**What is an agentic video editor?**
A video editor where an AI agent plans and makes the edit on your own footage, then takes corrections. You describe the video and the agent does the cutting on a timeline you can open.

**Is an agentic video editor the same as an AI video generator?**
No. A generator like Runway or Sora makes new footage from a prompt. An agentic editor edits the clips you already filmed. Vyra only edits your footage.

**Can I use Claude or ChatGPT as the agent?**
Yes. Connect either one to Vyra over MCP and it gets the same editing tools as the built-in agent. See [can Claude edit videos](/answers/can-claude-edit-videos) and [can ChatGPT edit videos](/answers/can-chatgpt-edit-videos).

**Do I need to know how to edit?**
No. "Make it feel faster" works. Knowing editing terms just makes your brief more exact.

**Can I still edit by hand?**
Yes. Open the timeline and drag a clip, retime a caption, or trim a cut. The agent and the timeline work on the same project.

## Related

- /answers/what-is-an-agentic-video-editor
- /best/agentic-video-editors
- /answers/edit-videos-by-describing
- /ai-video-editor
- /mcp
