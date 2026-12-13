---
title: "How to make a text label appear when an action happens with Claude"
description: "Time a text label to a visible action with Claude and Vyra MCP. Check the overlay’s start and end without changing other captions."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**With Vyra MCP, identify the action in your footage and time a text overlay to that moment. Review its first and last visible frame before keeping the label.**

A label for the final glaze should appear when the glaze enters the shot. If it appears during the previous step, viewers can misunderstand the process even when the spelling is correct.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Describe the action and the exact text the viewer should see.
2. Ask Claude to inspect the relevant source and its placement in the edit.
3. Choose an appearance and disappearance point based on the visible action.
4. Add or revise that overlay without changing unrelated captions.
5. Inspect frames near both edges of the label, then play through the action.

## An example to work from

“Show Final glaze when I begin brushing on the clear coat, and remove the label before the finished-pot shot. Inspect the action first. Keep the spoken captions and the clip order unchanged.”

## Check before finishing

The tool reference documents reading source analysis and timing, adding text and inspecting saved frames. Action recognition can be uncertain. Check the actual movement instead of assuming a source description pinpoints the perfect frame.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Should the label stay on screen for the whole source clip?**
Only if the action and reading time call for it. Set its range around the relevant action and check the surrounding steps.

**How can I check the label’s first and last frame?**
Ask for saved timeline frames around both edges, then play the action. Spot checks help with placement but do not establish that the whole movement reads correctly.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## More specific editing jobs

- [How to animate a mask reveal with Claude and Vyra](/how-to/animate-video-mask-reveal-with-claude)

## Related

- /how-to/check-video-text-readability-with-claude
- /docs/mcp/tools
