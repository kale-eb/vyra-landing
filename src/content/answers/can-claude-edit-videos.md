---
title: "Can Claude edit videos? What the connector does"
description: "Connect Claude to Vyra over MCP to cut your own clips, add captions and export a finished video. See what the editor handles and how to review the cut."
updated: '2026-12-16'
category: answers
---

**Yes. Connect Claude to an editor such as Vyra and it can make cuts, add captions and export a video from your footage. The connected editor supplies the timeline and editing tools.**

The [MCP setup guide](/docs/mcp) lists the tools Claude can use. [Vyra runs the edit on its servers](/blog/vyra-mcp-v2), so you can close the editor tab.

## What Claude can and can't do with video

| | Claude alone | Claude with Vyra over MCP |
| --- | --- | --- |
| Know what is in your footage | No | Yes, every clip is transcribed and described on upload |
| Cut and trim clips | No | Yes, on a multi-track timeline |
| Captions | Script text only | Styled, word-timed captions on the video |
| Music and beat sync | Suggestions only | Adds tracks and cuts to the beat |
| Motion graphics | Descriptions only | Builds and places them |
| Export a finished video | No | Yes, up to 4K |

## How to edit a video with Claude in 5 steps

1. **Add Vyra as a connector.** In Claude Desktop or on claude.ai, go to Customize, then Connectors, click "+ Add", then "Add custom connector". Name it `Vyra`, enter `https://api.usevyra.com/mcp`, and sign in when asked. In Claude Code, run the two commands below.

   ```
   claude mcp add --transport http Vyra https://api.usevyra.com/mcp
   claude mcp login Vyra
   ```

2. **Upload your footage to a Vyra project.** Vyra transcribes every word and writes a description of every scene. Claude uses those to know what is in the clips.
3. **Ask Claude for a plan.** "Propose a 45-second vertical cut with timestamps, then wait." You can change the plan in text before anything is cut.
4. **Tell Claude to build it.** "Cut the dead air, add 3 to 5 word captions, put music under my voice." Claude calls Vyra's editing tools and reports what it changed.
5. **Check it and fix one thing at a time.** Ask Claude to read the timeline back or show a frame. Open the project in Vyra if you want to drag a cut yourself, then export.

The full walkthrough for each client is on the [Claude video editor page](/claude) and in the [MCP docs](/docs/mcp).

## Other ways people edit video with Claude

- **Claude Code with ffmpeg.** Claude Code can write and run ffmpeg commands on files on your computer. This works for simple jobs like trimming a clip or joining two files. Claude is working from file names and timestamps you give it, so it can't find "the part where I laugh", and there is no timeline to open afterward.
- **Claude with another editor's connector.** A few other editors have MCP connectors too. We compared them in [best MCP servers for video editing](/best/mcp-servers-for-video-editing).
- **Claude for the planning only.** Paste a transcript and ask for a cut list, then do the cuts by hand in any editor. Slow, but it costs nothing extra.

## Why use Claude for this

- You describe edits in plain language, and Claude plans the cut, explains its choices, and revises when you push back.
- You reuse a subscription you already pay for. Claude Pro is $20 a month, and Vyra's MCP Starter plan is $24 a month.
- It works where you already use Claude, on desktop, in Claude Code, and on your phone.

## Do it in Vyra

```
You're connected to my Vyra project "launch week". List the assets and summarize the footage, then propose a 45-second vertical cut with timestamps. Wait for my OK before editing.
```

```
Build it as planned. Phrase captions, music under my voice, straight cuts. When you're done, read the timeline back to me.
```

## FAQ

**Does this work with Claude Code?**
Yes. Vyra's MCP server works from claude.ai, Claude Desktop, Claude Code, and Cursor. Developers tend to drive it from Claude Code, and the setup is the same.

**Can Claude watch my video?**
Claude doesn't watch the file. Vyra gives it the transcript, a description of every scene, and any frames you ask it to capture. That is enough to pick takes and check where text sits.

**Can ChatGPT edit videos the same way?**
Yes. Vyra connects to ChatGPT and Cursor over the same protocol.

**Is this text-to-video generation?**
No. Claude uses Vyra to edit the footage you supply. You can ask it to trim an existing shot or swap in another take.

**What does it cost to try?**
The web app has a 3-day free trial. MCP plans start at $24 a month.

## Sources

Checked December 16, 2026.

- [Vyra’s MCP documentation](/docs/mcp) lists Claude as a client and covers clip timing, text, captions and export.
- [Caleb’s server update](/blog/vyra-mcp-v2) explains how an agent can open a project and edit it without a browser tab staying open.
- [Web pricing](/pricing) lists the trial and the monthly price of MCP Starter.

## Related
- [Can ChatGPT edit videos?](/answers/can-chatgpt-edit-videos)
- [Claude video editor, setup and prompts](/claude)
- [Vyra for Claude users](/for/claude-users)
- [Set up the MCP connection](/docs/mcp)
- [What is an agentic video editor?](/answers/what-is-an-agentic-video-editor)
- [Conversational editing vs traditional editing](/answers/conversational-editing-vs-traditional-editing)
