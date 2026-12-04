# December 4 indexing repair

## Baseline and scope

Before this release, OpenSEO's Google URL Inspection data covered all 735 current sitemap URLs. 633 were indexed, 63 discovered but not indexed and 39 unknown. None were recorded as crawled but not indexed. The companion `2026-12-04-indexing-baseline.json` preserves the fixed URL cohort, recorded crawl times, canonicals and all 606 page rows from the complete final November 4 to December 1 GSC export. It contains public-site search data only.

Base main was c0b105d1773c45f22b01693aee8e48dc7142e697. Release branch is `codex/indexing-priority-fixes`. Use its merged PR and production status to establish actual deployment time. Do not assume this document's date is the deployment time.

## Workflow discovery changes

Four workflows gained a contextual incoming link from an indexed related page and a useful card on the docs hub.

| Workflow | Baseline Google state | Contextual parent |
| --- | --- | --- |
| /features/ai-captions | Discovered, not indexed | /tools/auto-caption-generator |
| /how-to/review-ai-video-edit-with-claude | Discovered, not indexed | /claude |
| /answers/reference-video-vs-template-in-vyra | Unknown | /features/reference-style-matching |
| /tools/beat-sync-video-editor | Discovered, not indexed | /best/beat-sync-video-editors |

No new competing URLs or page removals. These links improve discovery paths, but do not guarantee indexing. Existing FAQs, CTAs, article bodies and analytics remain intact apart from the contextual additions.

## Video repair

Previously, 861 rendered VideoObjects on 559 pages used date-only publication values. Google stored video warnings on 372 inspected pages. Most thumbnails were the generic social image. Artist idea pages could describe four reels while displaying three.

The shared selector now keeps visible embeds, schema and sitemap on the same first three resolved reels. Real posters were recovered from 71 public Instagram embeds and saved at stable site URLs. DZh-0ccu_cv lacked a verified poster and is held out of metadata while its visible embed remains. Instagram publication times could not be verified. Those videos retain sitemap entries with posters and players, without optional publication dates; they omit incomplete VideoObject schema.

The public YouTube MCP walkthrough supplied its actual timestamp, 2026-05-26T12:55:25-07:00, and a working video-specific thumbnail. Its watch URL is no longer mislabeled as a direct media contentUrl. The registry rejects date-only, invalid, future and generic-thumbnail metadata. Article modification dates never substitute for upload times. Media-bearing sitemap lastmod values reflect this actual markup repair, not a claim that their prose was rewritten.

This is a metadata correctness and discovery repair. Supporting embeds on article pages are not guaranteed eligibility as Google video watch pages. Removing invalid markup is not proof of better rankings or indexing.

## Validation

- Production build passed.
- TypeScript passed. Targeted ESLint passed with one pre-existing unused CodeBlock warning in MCP docs.
- Voice lint passed for the four changed content sections. Diff whitespace check passed.
- Regression checker passed across 818 rendered HTML pages, one fully verified VideoObject, 71 local JPEG posters and eight contextual workflow links.
- Existing conversion and factual inheritance checks passed across 689 entries.
- Live local video sitemap validated 405 pages and 546 player entries against visible iframes and working local posters.
- Isolated headless Chrome checks passed at 375px for docs, captions and MCP docs, including navigation from the new docs card. External requests and analytics were blocked; no user browser profile or visible window was used.

## Follow-up design

Three one-time audits are active for December 11, December 18 and January 1 at 8 a.m. America/Los_Angeles. IDs are vyra-indexing-repair-day-7, vyra-indexing-repair-day-14 and vyra-indexing-repair-day-28. The pre-existing paused daily GEO automation is unchanged.

Start with the fixed baseline cohort and four treatments. Inspect state transitions, crawls after deployment, canonical choices and historical versus fresh warnings. Report new URLs separately. Compare completed final GSC windows, query-level changes and verified conversion attribution when available. The comparison pages are observational only. The caption parent itself changed, global media metadata affects other pages, and later releases may confound results. Missing row data is not automatically zero. Page-level traffic cannot prove FAQ impact or signup causality.

## Sources checked December 4

- OpenSEO connected Google Search Console inspection for sc-domain:usevyra.com supplies indexing states, crawl times and canonicals. Its inspection is Google's stored record, not a live fetch.
- OpenSEO final GSC search analytics supplies the paginated November 4 to December 1 page/query data.
- [Google video structured data](https://developers.google.com/search/docs/appearance/structured-data/video) supports the verified timestamp and thumbnail requirements.
- [Google video sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps) supports the visible-player entries and optional publication dates.
- Registry source URLs identify the public embeds used to verify each poster. [The MCP walkthrough](https://www.youtube.com/watch?v=NLVotJ3-Mng) supplies the original publication timestamp.
