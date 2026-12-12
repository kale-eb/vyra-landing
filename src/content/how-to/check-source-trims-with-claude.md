---
title: "How to check whether a video cut uses the right source moment with Claude"
description: "Check a clip’s source selection with Claude. Distinguish slipping the source content from moving the whole timeline item."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Use Vyra MCP to inspect an item’s source timing and compare the moment actually placed on the timeline. Approve a slip or trim after checking both surrounding cuts.**

The timeline position can be correct while the clip shows the wrong part of a longer recording. Moving the whole item changes when it appears. Slipping its source content addresses a different problem.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Identify the timeline item by the scene and where it appears.
2. Ask Claude to inspect its source and timeline timing.
3. Describe the wanted action in the original recording and compare it with the current source selection.
4. If the timeline position should stay fixed, request a source-content adjustment rather than a move.
5. Review the revised action, the neighboring cuts and any audio tied to it.

## An example to work from

“The hand should lift the print during the shot near the middle. Inspect the source selection. Keep this item in its current timeline position and show me the proposed source moment before changing it.”

## Check before finishing

The public tools distinguish slipItem, which shifts source content without moving an item, from trimItem and move operations. Check available source material and the full action; a frame grab cannot establish that its movement reads naturally.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Is slipping a clip the same as moving it later?**
No. Slipping changes which source content appears inside an item while keeping its timeline placement. Moving changes when the item appears.

**What should I check after changing a source selection?**
Watch both neighboring cuts and listen to sound tied to the clip. Keeping a timeline position does not guarantee the new action or audio fits.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## Related

- /how-to/review-ai-video-edit-with-claude
- /docs/mcp/tools
