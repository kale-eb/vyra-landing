---
title: "Add subtitles to a video automatically from the transcript"
description: Vyra transcribes your video on upload and turns the transcript into subtitles you can restyle, limit to a time range, or fix word by word.
updated: '2026-12-04'
category: tools
facts:
  - "Best for: Talking head, podcast, tutorial, and vlog videos with clear speech"
  - "Input: Any MP4, MOV, or phone video with speech"
  - "Output: MP4; available resolution depends on your plan and export settings"
  - "Works with: Built-in chat, Claude, ChatGPT, Cursor over MCP"
  - "Web pricing: 3-day trial, then MCP plans from $24/mo or built-in AI plans from $54/mo"
reels:
  - DdcjJBPva-m
---

**Upload a video, let the transcript generate, pick a caption style. No retyping, no timing by hand. Every word stays editable on the timeline.**

The [Vyra MCP editing documentation](/docs/mcp) covers caption and text tools on an editable timeline.

## How it works

1. Upload the video. Vyra transcribes it and looks at what's on screen while it processes.
2. Open the Captions panel, or type "add subtitles to the whole video" in the chat.
3. Pick an AI caption template, or use Manual Captions to set your own font, size, color, stroke, and shadow.
4. Set a time range if you only want subtitles on part of it.
5. Fix any wrong words and export.

## What you can control

| Setting | Options |
| --- | --- |
| Caption mode | AI template with emphasis detection, or manual |
| Render style | Default, highlight active word, word-by-word, slide-up, slide-left |
| Words per caption | Max words and max characters |
| Line breaks | Break on punctuation, split on conjunctions |
| Type | Font family, weight, size, color, fill, decoration, stroke, shadow |
| Range | Whole video or a start and end time |
| Export | MP4, at the resolution available on your plan |

## Prompts to paste

```
Add subtitles to the whole video. Phrases of 3 to 5 words, white bold text with a thin black outline, centered in the lower third, no animation.
```

```
Subtitle only 0:00 to 0:45. Keep the text off my face and clear of the bottom 15 percent so the TikTok UI doesn't cover it.
```

```
The caption at 0:12 should say "gesso", not "jesso". Fix that one and leave everything else.
```

## When to use something else

- The audio is all music, no speech. Use text overlays instead.

## Check the captions before posting

Listen for names, numbers and words that change the meaning. Correct those before export. The [W3C captioning guidance](https://www.w3.org/WAI/media/av/captions/) explains why automatic captions need accuracy checks. Add any important sound information the transcript missed.

## FAQ

**Do I have to type anything?**
No. You only fix words the transcription got wrong.

**Can I change the style after generating?**
Yes. Select the captions and change the font, color, or position, or ask the chat.

**Will subtitles cover the TikTok UI?**
Only if you put them there. Ask for the lower third above the bottom 15 percent.

## Related

- /tools/auto-caption-generator
- /features/ai-captions
- /prompts/captions
- /how-to/choose-captions

## Sources

Checked December 4, 2026.

- [Vyra MCP editing documentation](/docs/mcp) documents caption and text tools on an editable timeline.
- Vyra in-app help, “Captions,” documents caption sources, time ranges and word corrections. Ask the editor for the named help sections to read the current instructions.
- [Vyra web pricing](/pricing) lists the trial, MCP and built-in AI plans, and resolution limits. Mobile plans are separate.
- [W3C captions guidance](https://www.w3.org/WAI/media/av/captions/) explains the need to review automatic text and include meaningful sound information.

The prompts are examples to adapt to your footage.
