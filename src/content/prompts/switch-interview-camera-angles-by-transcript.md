---
title: "Prompt for switching interview camera angles by transcript"
description: "Ask Claude and Vyra to inspect transcripts before swapping a second camera angle. Check the same spoken moment and preserve the intended audio."
updated: "2026-12-13"
category: "prompts"
level: "beginner"
reading_time: 4
facts: ["Workflow: Claude with Vyra MCP"]
---

**A useful camera-angle prompt identifies the anchor clip, the second recording and the spoken section to match. Ask Claude to inspect transcript alignment before replacing the visible angle.**

You filmed one answer on two cameras, but the files begin at different times. Matching their starts would show different words. Transcript-based synchronization is relevant only when the recordings actually contain a matching passage.

The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) documents the operations named below.

## Work through the edit

1. Identify the anchor recording and the second angle in the Vyra project.
2. Ask for a read-only comparison of their transcripts around the intended passage.
3. Choose the source phrase and the angle swap you want.
4. Approve the matched section and specify which audio should remain.
5. Listen and watch the first and last words around the swap before exporting.

## A brief to try

```
Identify the shared passage in these two interview recordings before editing. Keep the main recording as the anchor. Use the second angle for the sentence about opening the studio if the transcript can be matched. Preserve the main audio and flag uncertainty rather than substituting a similar answer. Show me both edges of the swap.
```

## Check the result

The public syncAndSwap tool synchronizes a second angle by transcript and swaps it into a clip. It is not evidence that any pair of files was recorded simultaneously. Inspect lip movement and sound at the cut, especially with repeated words or different takes.

Connect through the [MCP setup guide](/mcp). Web has a three-day trial, then needs a paid plan. Your AI client and Vyra are separate services. The MCP is headless, so Vyra does not need an open browser.

## FAQ

**Can matching words prove the files are from the same take?**
No. Different takes may repeat a sentence. Check the actual source recordings and the surrounding performance.

**Does this prompt create a simultaneous two-panel layout?**
It asks for an angle swap. A side-by-side comparison is a separate layout decision.

## Sources

Checked December 13, 2026. The [public MCP tool reference](https://www.usevyra.com/docs/mcp/tools) supports the named operations. [Caleb’s headless release](https://www.usevyra.com/blog/vyra-mcp-v2) documents project access without an open browser. The example brief and review method are suggestions for your footage, not a reported product test.

## Related

- /how-to/edit-two-person-interview-on-iphone
- /docs/mcp/tools
