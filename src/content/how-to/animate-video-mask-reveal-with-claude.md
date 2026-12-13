---
title: "How to animate a mask reveal with Claude and Vyra"
description: "Use a shape mask and mask keyframes over Vyra MCP to reveal part of supplied footage. Inspect the start, middle and end of the reveal."
updated: "2026-12-13"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Claude can use Vyra MCP to create a mask and write mask keyframes. Describe what should become visible and when, then review the reveal across its full range.**

A painting detail can open into the full canvas without replacing the underlying shot. Keep the source footage intact and treat the mask as the boundary of what the viewer sees.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the operations named below.

## Work through the edit

1. Name the project, source item and reveal range before editing.
2. Ask Claude to inspect the item and available mask operations.
3. Create a simple mask and set its starting and ending state with keyframes.
4. Inspect rendered frames at the start, middle and end, then watch the movement.
5. Revise the timing or shape only after deciding what the reveal should communicate.

## A brief to try

“Reveal the painting from a narrow center window to the full frame during the final two seconds. Keep the clip timing and audio unchanged. Use a mask and show me the closed, halfway and fully open states before exporting.” Treat those states as a review plan, not a claim that every intermediate frame was checked.

## Check the result

The public catalog documents createMask, editMaskProperties and writeKeyframes. A moving boundary can cross important detail or reveal empty space. Play the whole range and check the intended source item rather than accepting only a correct end frame.

Connect through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser.

## FAQ

**Does a mask reveal create new footage?**
It changes which part of existing media is visible. The supplied source remains the basis of the picture.

**Are three frame checks enough to approve the motion?**
They help inspect key states. Play the full reveal to check motion and intermediate edges before delivery.

## Sources

Checked December 13, 2026. The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents project access without an open browser. The example brief and review method are suggestions for your footage, not a reported product test.

## Related

- /how-to/time-a-video-label-to-an-action-with-claude
- /docs/mcp/tools
