# @sulansart reels on the site

The catalog lives in `src/content/reels.json` (72 reels pulled from the profile on 2026-09-26, with views, dates, and a short title). Pages pick reels with a `reels:` list in frontmatter, and `ReelStrip` embeds them with Instagram's player. Only the first three resolved reels are displayed. The video sitemap lists those visible reels when a verified real poster exists. VideoObject schema additionally requires the source's verified full publication timestamp. A calendar date is insufficient and is never converted to midnight.

175 pages carry reels. Newsletter issues attach the same way with `newsletter:` and render as cards with the cover and Sulan's own excerpt (`excerpt` in `src/content/newsletter/meta.json`).

Most used reels

| Reel | Views | Used for |
| --- | --- | --- |
| Da_tDQwtc-M | 8.7M | UGC hook and demo, compare pages, product |
| DZwM74ytJxF | 2.9M | Vlog, rough cut, alternatives pages |
| DajEylHSiz8 | 2.1M | Describe the edit, beginners, ChatGPT |
| DL3dH-7sK9U | 641K | Two-clip reveal, hooks, Reels growth |
| DZh-0ccu_cv | 464K | Commission reveal, before and after |
| DK9TNsLsdzM | 395K | Throwback hook |
| DXh77nmuY9l | 262K | Studio tour, b-roll |
| DXh8TpouYGm | 131K | Color wheel trend, motion graphics |
| DY4pVwtu3KD | 21K | Color wheel tutorial made in Vyra, step by step |

To add a reel to a page, add its id under `reels:` in the page frontmatter. To add a new reel, append it to `reels.json` first.

## Verified video metadata

`src/content/video-metadata.json` records the public source, player, real poster, verification date and original publication timestamp when available. Poster files live under `public/images/video-thumbnails/`. Verify the source before adding a record. Never use a generic social card or an article modification date.

Checked December 4, 2026. Public Instagram embeds supplied 71 reel posters but no verified publication times. Those reels remain visible and can appear in the video sitemap without the optional publication date. They do not emit incomplete VideoObject objects. DZh-0ccu_cv remains visible but has no verified poster, so it is held out of video metadata. The MCP YouTube walkthrough has a verified timestamp from its public watch page.

After changing this registry, run the production build and `node scripts/check-video-metadata.mjs`. Compare player URLs to rendered iframes and validate the video sitemap. Article pages with supporting video are not guaranteed video-result eligibility.

Sources checked December 4, 2026

- [Google VideoObject requirements](https://developers.google.com/search/docs/appearance/structured-data/video) supports the publication timestamp and thumbnail requirements.
- [Google video sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps) supports visible-player entries and optional publication dates.
- Each registry source URL supports that video's player and poster. The YouTube watch page supports its original upload timestamp.
