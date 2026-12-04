---
title: "AI motion graphics generator: animated titles, lower thirds, and charts from a prompt"
description: Vyra builds motion graphics from a description, drops them on your timeline where you want, and changes them when you ask.
updated: '2026-12-04'
category: tools
facts:
  - "Best for: Title cards, lower thirds, animated lists, callouts, charts, branded intros"
  - "Input: A text prompt, optionally a time range and a reference frame"
  - "Output: MP4; available resolution depends on your plan and export settings"
  - "Works with: Built-in chat, Claude, ChatGPT, Cursor over MCP"
  - "Web pricing: 3-day trial, then MCP plans from $24/mo or built-in AI plans from $54/mo"
reels:
  - DXh8TpouYGm
  - DY4pVwtu3KD
---

**Describe a lower third, a list that reveals as you speak, or an animated chart. Vyra places the graphic on your timeline, and you can ask for changes to its words, timing and look.**

The [Vyra motion-graphics documentation](/docs/guide#motion-graphics) covers creating animated overlays and changing them through conversation.

## How it works

1. Open the Motion Graphics panel, or describe the graphic in the chat.
2. Say what you want and, if you like, when it should appear.
3. Click Generate with AI. A motion graphics sub-agent writes the animation.
4. Check it on the canvas. To change it, select it and ask. "Make the text say Chapter 2." "Slow the entrance down."
5. Save it as a preset if you'll reuse it. Then export.

## What you can control

| Setting | Options |
| --- | --- |
| Type | Title card, lower third, list, callout, chart, intro, anything you describe |
| Timing | Start, duration, how it enters and exits |
| Style | Fonts and colors from your chosen style, or ones you name |
| Reference | The agent can inspect timeline or reference frames to guide the look |
| Reuse | Save as Preset, apply from My Presets |
| Editing | Editable fields when available, or changes requested through chat |

## Prompts to paste

```
When I list the three tools, animate the three names on screen one at a time as I say them, stacked on the left, bold, white on a dark bar. Keep them all up until I finish the list, then clear them together.
```

```
Add a lower third with my name and @sulansart for the first 4 seconds. Small, bottom left, slide in from the left.
```

```
Make an animated bar chart for the numbers I say between 0:20 and 0:32: 40 percent, 25 percent, 35 percent. Bars grow as each number is spoken.
```

## When to use something else

- You already have a finished animation you want to preserve. Import it instead of recreating it.
- You need to move every keyframe by hand. After Effects does that. Vyra's graphics are edited by prompt.
- It's just a static title. Use the Text panel. Faster and you can edit it on the canvas.

## FAQ

**Can I edit the graphic by hand?**
Select it and check Fields in Properties for editable values. Ask the chat to change anything else. Plain text, shapes and layouts have their own controls.

**Can it match a video I like?**
Yes. Attach a reference, go to a timestamp, click Add to chat. Describe which parts of that frame's type and motion you want to match, then review the result.

**Where are they rendered?**
Vyra prepares motion graphics on its servers. The final export route depends on the project and how you export. Follow the progress message about whether to keep the app or browser open.

## Related

- /features/motion-graphics
- /prompts/motion-graphics
- /tools/lower-third-generator
- /tools/title-card-maker

## Sources

Checked December 4, 2026.

- [Vyra motion-graphics documentation](/docs/guide#motion-graphics) documents creating animated overlays and changing them through conversation.
- Vyra in-app help, “Motion graphics,” documents editable fields, conversational changes and saving presets. Ask the editor for the named help sections to read the current instructions.
- [Vyra web pricing](/pricing) lists the trial, MCP and built-in AI plans, and resolution limits. Mobile plans are separate.

The prompts are examples to adapt to your footage.
