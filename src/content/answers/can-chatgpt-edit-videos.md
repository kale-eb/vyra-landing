---
title: "Can ChatGPT edit videos? What the connector does"
description: "Connect ChatGPT to Vyra over MCP to cut your own clips, add captions and export a finished video. See what the editor handles and how to review the cut."
updated: '2026-12-16'
category: answers
---

**Yes. Connect ChatGPT to an editor such as Vyra and it can make cuts, add captions and export a video from your footage. The connected editor supplies the timeline and editing tools.**

The [MCP setup guide](/docs/mcp) lists the tools ChatGPT can use. [Vyra runs the edit on its servers](/blog/vyra-mcp-v2), so you can close the editor tab.

## What ChatGPT can and can't do with video

| | ChatGPT alone | ChatGPT with the Vyra connector |
| --- | --- | --- |
| Know what is in your footage | Not reliably | Yes, every clip is transcribed and described on upload |
| Cut and trim clips | No | Yes, on a multi-track timeline |
| Captions | Script text only | Styled, word-timed captions on the video |
| Music and beat sync | Suggestions only | Adds tracks and cuts to the beat |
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

## Which footage to bring

- **You filmed footage and need it edited.** Use ChatGPT with Vyra, or Vyra's built-in chat.
- **You’re missing a shot.** Ask ChatGPT to list gaps in the edit. Film the missing close-up or choose footage you have permission to use.
- **You have a reference.** Say what to borrow, like the length of the opening shot. Tell the editor which clips belong in the final cut.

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
Yes. It's the same protocol and the same editor.

**Is this the same as CapCut's AI or Descript's assistant?**
Those assistants live inside their own apps. With a connector, the AI you already use is the one editing, so you don't learn a second assistant.

**What does it cost?**
The web app has a 3-day free trial. Connector (MCP) plans start at $24 a month on top of the ChatGPT plan you already have.

## Sources

Checked December 16, 2026.

- [Vyra’s MCP documentation](/docs/mcp) lists ChatGPT as a client and covers clip timing, text, captions and export.
- [Caleb’s server update](/blog/vyra-mcp-v2) explains how an agent can open a project and edit it without a browser tab staying open.
- [Web pricing](/pricing) lists the trial and the monthly price of MCP Starter.

## Related
- [Can Claude edit videos?](/answers/can-claude-edit-videos)
- [ChatGPT video editor, setup and prompts](/chatgpt)
- [How to connect ChatGPT to Vyra](/tutorials/connect-chatgpt)
- [Vyra for ChatGPT users](/for/chatgpt-users)
- [What is an agentic video editor?](/answers/what-is-an-agentic-video-editor)
- [What is a video editing MCP server?](/answers/video-editing-mcp)
