---
title: "Cut a video to music: land every edit on the beat"
description: Upload a track, say how you want the energy to move, and Vyra puts the cuts on the beats with the clip audio ducked or muted underneath.
updated: '2026-12-04'
category: tools
facts:
  - "Best for: Recaps, montages, product reveals, before-and-after edits, art timelapses"
  - "Input: Your clips plus a music track you have the rights to"
  - "Output: MP4; available resolution depends on your plan and export settings"
  - "Works with: Built-in chat, Claude, ChatGPT, Cursor over MCP"
  - "Web pricing: 3-day trial, then MCP plans from $24/mo or built-in AI plans from $54/mo"
reels:
  - DZCKNJiupPa
---

**Give Vyra your clips and a music track, then describe which beats or phrase changes should carry the cuts. The agent uses the rhythm analysis to assemble the sequence. Listen back and adjust any cut that feels early or late.**

The [Vyra MCP editing documentation](/docs/mcp) covers placing video and audio on the timeline and changing their timing.

## How it works

1. Upload the clips and the track.
2. Say where the song builds, where it drops, and how dense the cuts should be in each part.
3. The agent lays the clips out on the beat grid and sets the clip audio how you asked.
4. Adjust a cut or a section by prompt.
5. Export with a social preset.

## What you can control

| Setting | Options |
| --- | --- |
| Density | Cuts per beat or per bar, different per section |
| Clip audio | Muted, ducked under the music, or kept |
| Music volume | Keyframed fades, ducking under speech |
| Order | Chronological, energy-matched, or a list you name |
| Speed | Speed ramps on hits |
| Duration | Trim the song to a length that ends on a hit |

## Prompts to paste

```
Cut the clips to this song. Slow and wide in the intro, one cut per beat once the drums come in, and end on the final hit at 0:28. Mute the clip audio.
```

```
Keep my voice from the clips on top and duck the music to 20 percent whenever I'm speaking, back to 80 percent in between.
```

```
Speed ramp the skateboard clip into the drop. Slow for half a second, then snap to full speed on the beat.
```

## When to use something else

- You already have a finished template whose timing you want to keep.
- The track has no steady beat. Ask Vyra to cut on phrases or timestamps instead.
- You do not have permission to publish the song. Choose a track you can use before building the cut.

## FAQ

**Does it detect the beat itself?**
Yes. BPM, beat positions, and onsets from the audio analysis.

**Can I mix speech and music?**
Yes. Volume is keyframable per item, so music can drop under any spoken part.

**How short can the result be?**
Give a target length and name the hit to end on. The source footage and the chosen section of the song need to cover that length.

## Related

- /tools/beat-sync-video-editor
- /features/beat-sync
- /how-to/choose-music
- /tools/add-music-to-video

## Sources

Checked December 4, 2026.

- [Vyra MCP editing documentation](/docs/mcp) documents placing video and audio on the timeline and changing their timing.
- Vyra in-app help, “Audio features,” documents rhythm analysis, music levels and volume keyframes. Ask the editor for the named help sections to read the current instructions.
- [Vyra web pricing](/pricing) lists the trial, MCP and built-in AI plans, and resolution limits. Mobile plans are separate.

The prompts are examples to adapt to your footage.
