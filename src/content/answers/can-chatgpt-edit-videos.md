---
title: "Can ChatGPT edit videos? Yes, with a video editor connected"
description: "Yes. ChatGPT has no video timeline of its own, but connected to Vyra over MCP it cuts your footage, adds captions and music, and exports. Setup takes five steps."
updated: '2026-12-07'
category: answers
---

**Yes, ChatGPT can edit videos once it is connected to a video editor. ChatGPT alone has no timeline and no way to export a finished edit. Add Vyra as a ChatGPT connector (built on MCP, the same protocol Claude uses) and ChatGPT reads your footage's transcripts and scene descriptions, builds the cut, captions it, syncs music, and exports, all on a timeline you can open and adjust. Setup takes a few minutes and uses the ChatGPT plan you already pay for.**

## What ChatGPT can and can't do with video

| | ChatGPT alone | ChatGPT with the Vyra connector |
| --- | --- | --- |
| Know what is in your footage | Not reliably | Yes, every clip is transcribed and described on upload |
| Cut and trim clips | No | Yes, on a multi-track timeline |
| Captions | Script text only | Styled, word-timed captions on the video |
| Music and beat sync | Suggestions only | Adds tracks and cuts to the beat |
| Generate a video from text (Sora) | Synthetic clips | No, Vyra edits the footage you filmed |
| Export a finished video | No | Yes, up to 4K |

## How to edit a video with ChatGPT in 5 steps

1. **Add Vyra as a connector.** On the web, go to `https://chatgpt.com/plugins`, click the plus button, then "Add custom MCP server". Name it `Vyra`, enter `https://api.usevyra.com/mcp`, set authentication to OAuth, and select "Create as a plugin". Install it and sign in to Vyra. For Codex, including in the ChatGPT desktop app, run the two commands below.

   ```
   codex mcp add vyra --url https://api.usevyra.com/mcp
   codex mcp login vyra
   ```

2. **Upload your footage to a Vyra project.** Vyra transcribes every word and writes a description of every scene. ChatGPT uses those to know what is in the clips.
3. **Ask ChatGPT for a plan.** "Propose a 45-second vertical cut with timestamps, then wait." You can change the plan in text before anything is cut.
4. **Tell ChatGPT to build it.** "Find the strongest 45 seconds, cut the pauses, add phrase captions, put music under my voice." ChatGPT calls Vyra's editing tools and reports what changed.
5. **Check it and fix one thing at a time.** Ask ChatGPT to read the timeline back. Open the project in Vyra if you want to drag a cut yourself, then export.

The longer walkthrough is in [how to connect ChatGPT to Vyra](/tutorials/connect-chatgpt), and prompts to paste are on the [ChatGPT video editor page](/chatgpt).

## ChatGPT, Sora, or an AI editor

- **You filmed footage and need it edited.** Use ChatGPT with Vyra, or Vyra's built-in chat.
- **You need footage you never filmed**, like b-roll, product shots, or concepts. Use a generator like Sora or Runway.
- **You want both.** Generate the b-roll, then edit it together with your real footage in an editor. Generators make clips. Editors cut them.

## Do it in Vyra

```
You're connected to my Vyra project "october ads". List the assets, then propose three 30-second vertical cuts with different hooks. Wait for my pick before building.
```

```
Build the one I picked. Remove pauses over half a second, filler words, and retakes. Add word-by-word captions, bold white, slightly above center. Then read the timeline back with start and end times.
```

## FAQ

**Can I use my existing ChatGPT account?**
Yes. Vyra's MCP plans are for people who bring their own ChatGPT, Claude, or Cursor subscription.

**Does this work with Claude too?**
Yes. It's the same protocol and the same editor. See [can Claude edit videos](/answers/can-claude-edit-videos).

**Is this the same as CapCut's AI or Descript's assistant?**
Those assistants live inside their own apps. With a connector, the AI you already use is the one editing, so you don't learn a second assistant.

**What does it cost?**
The web app has a 3-day free trial. Connector (MCP) plans start at $24 a month on top of the ChatGPT plan you already have. See [pricing](/pricing).

## Related
- [ChatGPT video editor, setup and prompts](/chatgpt)
- [How to connect ChatGPT to Vyra](/tutorials/connect-chatgpt)
- [Vyra for ChatGPT users](/for/chatgpt-users)
- [What is an agentic video editor?](/answers/what-is-an-agentic-video-editor)
- [What is a video editing MCP server?](/answers/video-editing-mcp)
