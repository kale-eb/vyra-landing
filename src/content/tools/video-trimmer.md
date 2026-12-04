---
title: "Video trimmer: trim, split, and export a time range by description or by hand"
description: Vyra trims and splits clips from a plain instruction or on the timeline, and can export just a time range with start and end handles.
updated: '2026-12-04'
category: tools
facts:
  - "Best for: Quick trims, pulling one section out of a long recording, tightening a clip's start and end"
  - "Input: Any MP4, MOV, or phone video"
  - "Output: MP4; available resolution depends on your plan and export settings"
  - "Works with: Built-in chat, Claude, ChatGPT, Cursor over MCP"
  - "Web pricing: 3-day trial, then MCP plans from $24/mo or built-in AI plans from $54/mo"
---

**Cut off what you don't need from the start, the end, or the middle. In Vyra you can ask ("start when I say hello, end after the wave"), drag on the timeline, or set start and end handles at export.**

[Vyra Getting Started](/docs/guide#agent-vs-you) covers trimming, splitting and fine-tuning cuts on the timeline.

## How it works

1. Upload the video or open a project.
2. Trim by asking in the chat, or select the clip and drag its edges or split it.
3. To export just a section, open Export and drag the time range handles.
4. Pick a preset and export.

## What you can control

| Setting | Options |
| --- | --- |
| Trim by | Timestamps, quoted words from the transcript, or a described shot |
| Split | At a timestamp or at a natural break |
| Time-range export | Start and end handles with a live duration readout |
| Resolution | 4K (upscale), 1440p (upscale), Original, 1080p, 720p, 480p |
| Format | MP4 H.264 |
| Bitrate | Available range depends on the selected resolution |

## Prompts to paste

```
Trim this clip so it starts the moment I say "okay so" and ends right after I wave. Nothing else.
```

```
Split the video at 2:14 and delete everything before it.
```

```
Export only 0:30 to 1:15 at original resolution, balanced quality.
```

## When to use something else

- One quick cut on a file you won't edit further. Your OS tool is faster.
- You need lossless trimming with no re-encode. Vyra re-encodes on export.
- The file is way over your plan's duration limit. You'll see a warning.

## FAQ

**Does trimming touch the original file?**
No. Vyra edits a 720p proxy and uses the original for export.

**Can I trim by what was said?**
Yes. Quote the line you want to start on, then play the cut back to check the first word and any breath before it.

**Does export run on a server?**
It depends on the export route. Most web exports run in the browser. Longer web exports can run on Vyra’s servers once their footage is uploaded. MCP exports use the server. Follow the progress message before closing a browser tab.

## Related

- /tools/remove-silence-from-video
- /tools/edit-video-by-typing
- /prompts/export-for-platform
- /tutorials/export-for-tiktok

## Sources

Checked December 4, 2026.

- [Vyra Getting Started](/docs/guide#agent-vs-you) documents trimming, splitting and fine-tuning cuts on the timeline.
- Vyra in-app help, “Exporting” and “Uploading assets,” documents time-range export, original-media exports and browser or server rendering. Ask the editor for the named help sections to read the current instructions.
- [Vyra web pricing](/pricing) lists the trial, MCP and built-in AI plans, and resolution limits. Mobile plans are separate.

The prompts are examples to adapt to your footage.
