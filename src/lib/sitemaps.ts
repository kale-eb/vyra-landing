import { displayedReels, reelUrl } from "@/lib/reels";
import { MCP_SETUP_VIDEO_URL, VIDEO_METADATA_UPDATED_AT, videoMetadataFor } from "@/lib/video-metadata";
import { SITE_URL, SECTION_KEYS, getEntries, type Entry, type SectionKey } from "@/lib/content";
import { getBlogPosts } from "@/lib/blog";
import reviews from "@/content/reviews.json";
import { getNewsletterPosts } from "@/lib/newsletter";
import { FAMILIES } from "@/lib/pseo";

export type SitemapVideo = { title: string; description: string; contentLoc?: string; playerLoc?: string; thumbnail: string; uploadDate?: string };
export type SitemapUrl = { loc: string; lastmod: string; video?: SitemapVideo; videos?: SitemapVideo[] };

const STATIC_LASTMOD = "2026-09-24";

// These pages' rendered media markup changed, even if the article text did not.
function entryLastmod(entry: Entry) {
  return entry.video || entry.reels.length ? [entry.updated, VIDEO_METADATA_UPDATED_AT].sort().at(-1)! : entry.updated;
}

const CORE_STATIC: SitemapUrl[] = [
  { loc: "/", lastmod: STATIC_LASTMOD },
  { loc: "/pricing", lastmod: STATIC_LASTMOD },
  { loc: "/about", lastmod: STATIC_LASTMOD },
  ...((reviews as unknown[]).length ? [{ loc: "/reviews", lastmod: STATIC_LASTMOD }] : []),
  { loc: "/docs", lastmod: "2026-12-14" },
  { loc: "/docs/iphone", lastmod: "2026-12-14" },
  { loc: "/docs/guide", lastmod: "2026-05-26" },
  { loc: "/docs/first-project", lastmod: "2026-05-26" },
  { loc: "/docs/mcp", lastmod: "2026-12-11" },
  { loc: "/docs/mcp/tools", lastmod: "2026-12-11" },
  { loc: "/docs/api", lastmod: "2026-11-25" },
  { loc: "/app-support", lastmod: STATIC_LASTMOD },
  { loc: "/delete-account", lastmod: STATIC_LASTMOD },
  { loc: "/author/sulan", lastmod: STATIC_LASTMOD },
  { loc: "/privacy", lastmod: "2026-12-11" },
  { loc: "/terms", lastmod: "2026-12-11" },
];

/** Hub plus hand-written pages. Generated pages go in their family's sitemap (see familyUrls). */
function sectionUrls(section: SectionKey): SitemapUrl[] {
  const entries = getEntries(section).filter((e) => !e.generated);
  const latest = entries.reduce((m, e) => (entryLastmod(e) > m ? entryLastmod(e) : m), "2026-09-24");
  return [
    { loc: `/${section}`, lastmod: latest },
    ...entries.map((e) => ({ loc: e.url, lastmod: entryLastmod(e) })),
  ];
}

/** One child sitemap per programmatic family, so Search Console shows index coverage per template. */
function familyUrls(): Record<string, SitemapUrl[]> {
  const out: Record<string, SitemapUrl[]> = {};
  for (const f of FAMILIES) {
    out[f.sitemap] = getEntries(f.section)
      .filter((e) => e.generated === f.key)
      .map((e) => ({ loc: e.url, lastmod: entryLastmod(e) }));
  }
  return out;
}

/** Child sitemap names and their URL lists. Only non-empty children are listed in the index. */
export async function childSitemaps(): Promise<Record<string, SitemapUrl[]>> {
  const blogPosts = await getBlogPosts();
  const product = getEntries("product").map((e) => ({ loc: e.url, lastmod: entryLastmod(e) }));
  const out: Record<string, SitemapUrl[]> = {
    core: [...CORE_STATIC, ...product, ...sectionUrls("features"), ...sectionUrls("templates")],
    tools: sectionUrls("tools"),
    compare: [...sectionUrls("compare"), ...sectionUrls("alternatives")],
    best: sectionUrls("best"),
    for: sectionUrls("for"),
    formats: sectionUrls("formats"),
    "how-to": sectionUrls("how-to"),
    prompts: sectionUrls("prompts"),
    ideas: sectionUrls("ideas"),
    answers: sectionUrls("answers"),
    tutorials: sectionUrls("tutorials"),
    glossary: [{ loc: "/glossary", lastmod: getEntries("glossary").reduce((m, e) => (e.updated > m ? e.updated : m), "2026-09-24") }],
    newsletter: [
      { loc: "/newsletter", lastmod: getNewsletterPosts()[0]?.date ?? STATIC_LASTMOD },
      ...getNewsletterPosts().map((p) => ({ loc: `/newsletter/${p.slug}`, lastmod: p.date })),
    ],
    // Hidden posts are only off the /blog page; their URLs stay indexed.
    blog: [
      { loc: "/blog", lastmod: blogPosts.reduce((m, p) => (p.updated > m ? p.updated : m), STATIC_LASTMOD) },
      ...blogPosts.map((p) => ({ loc: p.url, lastmod: p.updated })),
    ],
    ...familyUrls(),
  };
  // Generated pages reuse reels from their source page; list each reel only on the page it belongs to.
  const video: SitemapUrl[] = SECTION_KEYS.concat()
    .flatMap((s) => getEntries(s))
    .concat(getEntries("product"))
    .filter((e) => !e.generated && (e.video || e.reels.length))
    .map((e) => {
      const videos: SitemapVideo[] = [];
      const ownVideo = e.video ? videoMetadataFor(new URL(e.video, SITE_URL).href) : undefined;
      if (ownVideo) {
        videos.push({ title: e.title, description: e.description, playerLoc: ownVideo.embedUrl, thumbnail: ownVideo.thumbnailUrl, uploadDate: ownVideo.uploadDate });
      }
      for (const r of displayedReels(e.reels)) {
        const metadata = videoMetadataFor(reelUrl(r.id));
        if (!metadata) continue;
        videos.push({
          title: r.title,
          description: `${r.title}. Instagram reel by Sulan Zhang (@sulansart), example on ${e.title}.`,
          playerLoc: metadata.embedUrl,
          thumbnail: metadata.thumbnailUrl,
          uploadDate: metadata.uploadDate,
        });
      }
      return { loc: e.url, lastmod: entryLastmod(e), videos };
    }).filter((entry) => entry.videos.length > 0);
  const setupVideo = videoMetadataFor(MCP_SETUP_VIDEO_URL);
  if (setupVideo) video.push({ loc: "/docs/mcp", lastmod: "2026-12-04", videos: [{ title: "Vyra MCP server setup walkthrough", description: "Connect an AI client to Vyra and edit your footage through chat.", playerLoc: setupVideo.embedUrl, thumbnail: setupVideo.thumbnailUrl, uploadDate: setupVideo.uploadDate }] });
  if (video.length) out.video = video;
  return out;
}

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function renderUrlset(urls: SitemapUrl[]): string {
  const hasVideo = urls.some((u) => u.video || u.videos?.length);
  const ns = `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${hasVideo ? ' xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"' : ""}`;
  const body = urls
    .map((u) => {
      const list = [...(u.video ? [u.video] : []), ...(u.videos ?? [])];
      const v = list
        .map(
          (vid) =>
            `\n    <video:video>\n      <video:thumbnail_loc>${esc(vid.thumbnail)}</video:thumbnail_loc>\n      <video:title>${esc(vid.title)}</video:title>\n      <video:description>${esc(vid.description)}</video:description>\n      ${vid.contentLoc ? `<video:content_loc>${esc(vid.contentLoc)}</video:content_loc>` : `<video:player_loc>${esc(vid.playerLoc!)}</video:player_loc>`}${vid.uploadDate ? `\n      <video:publication_date>${esc(vid.uploadDate)}</video:publication_date>` : ""}\n      <video:family_friendly>yes</video:family_friendly>\n    </video:video>`,
        )
        .join("");
      return `  <url>\n    <loc>${esc(SITE_URL + u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>${v}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset ${ns}>\n${body}\n</urlset>\n`;
}

export async function renderIndex(): Promise<string> {
  const children = await childSitemaps();
  const body = Object.entries(children)
    .filter(([, urls]) => urls.length > 0)
    .map(([name, urls]) => {
      const lastmod = urls.reduce((m, u) => (u.lastmod > m ? u.lastmod : m), "2026-01-01");
      return `  <sitemap>\n    <loc>${SITE_URL}/sitemaps/${name}.xml</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}
