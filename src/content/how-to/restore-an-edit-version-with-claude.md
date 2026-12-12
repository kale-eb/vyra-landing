---
title: "How to return to an earlier video edit with Claude"
description: "List saved Vyra versions with Claude, preserve the current timeline and choose the specific earlier edit to restore."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Use Vyra MCP’s saved versions to inspect earlier edits and restore the one you choose. Preserve the current timeline as a named version before replacing it.**

You liked yesterday’s pacing but have since added useful captions. Restoring a whole earlier timeline may also remove those later changes. Decide whether you need a complete rollback or a smaller revision.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Confirm the project and variation, then ask Claude to list saved versions.
2. Save the current timeline with a name you will recognize.
3. Compare available version names and dates with the edit you want back.
4. Select the specific earlier version and ask Claude to restore it.
5. Review captions, audio and the ending before making another export.

## An example to work from

“Save the current timeline as Before rollback. List the existing versions and wait while I choose which one to restore. I want to keep a way back to the current captions.” A saved version and a finished exported video serve different purposes.

## Check before finishing

The public reference documents listing, saving and restoring versions. It does not promise an earlier version exists before you saved one. If the desired version is absent, describe the changes you want instead of assuming the agent can reconstruct every previous state.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Can Claude restore a version that was never saved?**
The documented tool restores available saved versions. Inspect the list first; do not assume every past state is retained.

**Will restoring yesterday’s edit preserve captions added today?**
A whole-version restore can replace later timeline changes. Save the current state first and inspect what the chosen earlier version contains.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## Related

- /how-to/review-ai-video-edit-with-claude
- /docs/mcp/tools
