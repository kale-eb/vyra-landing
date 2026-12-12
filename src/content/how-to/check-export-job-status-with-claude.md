---
title: "How to check whether a Claude video export actually finished"
description: "Check an existing Vyra export job with Claude, distinguish running from complete and open the finished video before sharing."
updated: "2026-12-12"
category: "how-to"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**Ask Claude to check the Vyra export job and report its current status and finished output. Starting an export is not the same as receiving a completed video.**

You asked for an export and received an acknowledgement. Before sending anything to a client, establish whether the export is still running, failed or produced a usable file.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the timeline inspection and editing operations used here.

## Work through it

1. Confirm the project, variation and export request you are checking.
2. Ask Claude to inspect the existing job rather than immediately start another export.
3. Wait for the reported status and any useful failure message.
4. When complete, request the finished output and open it.
5. Check picture, sound and the ending before sharing. Retry only when the result gives you a reason.

## An example to work from

“Check the export job already started for this variation. Tell me whether it is pending, running, failed or complete. If complete, give me the finished output. Do not start another export while this one is running.”

## Check before finishing

The tool reference names exportProject and getJobStatus. It does not guarantee that every job finishes successfully or within a fixed time. A completed status is useful evidence, and opening the finished file remains part of delivery.

Connect your client through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser tab.

## FAQ

**Should I send another export request if I do not yet have a file?**
Check the existing job first. Repeating a request is not evidence that the earlier job failed.

**Does a completed job remove the need to watch the file?**
No. Open the actual output and check picture, sound and the ending before sharing it.

## Sources

Checked December 12, 2026. [Vyra’s public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named read and edit operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents editing without an open Vyra browser. The example request is a brief to adapt, not a benchmark or a completed edit.

## Related

- /mcp
- /docs/mcp/tools
