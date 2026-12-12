---
title: "How to check a video against a required shot list with Claude"
description: "Compare required shots with uploaded assets and timeline use. Ask Claude to flag missing or uncertain matches before editing."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Give Claude a required shot list and ask Vyra MCP to compare it with project assets and the current timeline. Review missing or uncertain matches before adding footage.**

You promised a creator that the finished product and the packaging would both appear. Both files may be uploaded even when only one is used. Separate media availability from inclusion in the actual cut.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Write the required shots in plain language, including any minimum hold you care about.
2. Ask Claude to inspect project assets and identify candidate source clips.
3. Have it compare the candidates with items actually used on the timeline.
4. Review uncertain visual matches and flag required shots with no usable source.
5. Approve only the missing placements, then watch their surrounding cuts.

## An example to work from

“Check this draft for the finished painting, a close view of its surface and a shot showing its scale. For each requirement, tell me whether matching footage exists and whether it is used. Do not add stock or rearrange the edit yet.”

## Check before finishing

An unused asset is not automatically a missing requirement. A rough color study might deliberately stay out of the final video. Your list, rather than every uploaded file, defines completeness.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Will the agent know which shots my client requires?**
Give it the actual list. A footage inventory cannot establish an agreement that you have not supplied.

**Is every unused upload a missing shot?**
No. Your required-shot list defines the job. Extra takes and experiments may deliberately stay out of the finished cut.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## Related

- /how-to/make-shot-list-from-footage-with-claude
- /docs/mcp/tools
