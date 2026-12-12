---
title: "How to separate captions by speaker with Claude"
description: "Use speaker-split captions over Vyra MCP, review uncertain speaker changes and correct labels against the recording."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Vyra MCP can generate captions split by speaker. Ask Claude to inspect the transcript, separate the speakers and apply a readable distinction, then verify the labels against the recording.**

In an interview, the person off camera may speak while the other person stays visible. A caption’s color should follow the voice you intend to identify, not simply the face filling the frame.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Ask Claude to inspect the transcript and the speaker distinctions available.
2. Describe which voices need separate caption treatment.
3. Request speaker-split captions with a clear style and restrained word grouping.
4. Check names, interruptions and lines spoken off camera.
5. Correct mistaken attribution and play the whole exchange before exporting.

## An example to work from

“Caption this two-person interview with separate speaker treatment. Use readable phrases. Flag uncertain speaker changes instead of inventing names. Leave non-speech music uncaptained unless it conveys something important.”

## Check before finishing

The public addCaptions entry supports optional speaker splitting. That does not guarantee perfect diarization or recognition of a person’s name. A human review of who said each line remains necessary, especially during overlap.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Does split by speaker identify everyone by their real name?**
Do not assume it does. Supply approved labels and verify them against the recording. The tool capability is speaker separation, not guaranteed personal identification.

**What happens when two people speak at once?**
Review the overlap manually. Ask for uncertain attribution to be flagged rather than assuming speaker separation is accurate.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## Related

- /features/ai-captions
- /docs/mcp/tools
