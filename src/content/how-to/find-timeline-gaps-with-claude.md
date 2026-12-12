---
title: "How to find gaps in a video timeline with Claude"
description: "Inspect visual timeline coverage with Claude and Vyra MCP, check suspected gaps and preserve intentional pauses."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Ask Claude with Vyra MCP to inspect visual-item time ranges, list uncovered intervals and render frames around them. Approve any repair after checking what you meant to show.**

A pause between two shots might be an accidental hole, a deliberate black beat or a title on another track. Inspect all visual tracks before moving clips together.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Name the project and variation to inspect. Ask for a read-only first pass.
2. Have Claude read the timeline and list intervals with no intended visual coverage.
3. Include overlays and still images when deciding whether an interval is actually empty.
4. Render frames around each suspected gap and review it in playback.
5. Approve a narrow move or trim only after deciding whether the pause belongs in the video.

## An example to work from

“List possible visual gaps in this timeline with their start and end times. Include overlays. Do not move anything yet. Show frames around the gaps so I can distinguish a deliberate black beat from a missing shot.”

## Check before finishing

Timeline coverage cannot guarantee that every source frame contains a picture. A clip can itself contain black frames. Rendered spot checks also do not replace playback of a whole uncertain interval.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Does continuous timeline coverage prove there are no black frames?**
No. A source clip may contain black frames. Inspect the suspected region and play it before accepting the result.

**Can another visual track fill a suspected gap?**
Yes. Inspect stills, text and overlays as well as the main video track before classifying a region as empty.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## Related

- /how-to/review-ai-video-edit-with-claude
- /docs/mcp/tools
