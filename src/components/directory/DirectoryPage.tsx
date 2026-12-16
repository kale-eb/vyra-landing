import SitePage from "@/components/SitePage";
import Link from "next/link";
import IntentLink from "../IntentLink";
import Markdown from "./Markdown";
import DirectoryNav from "./DirectoryNav";
import SitePlate from "@/components/SitePlate";
import ReelStrip from "./ReelStrip";
import NewsletterCards from "./NewsletterCards";
import MobileFaq from "./MobileFaq";
import { displayedReels, reelUrl } from "@/lib/reels";
import { videoJsonLd } from "@/lib/video-metadata";
import { SHARE_IMAGE } from "@/lib/share-image";
import { getNewsletterPosts } from "@/lib/newsletter";
import { childLinks } from "@/lib/pseo/links";
import {
  SITE_URL,
  SECTIONS,
  extractFaq,
  extractRanked,
  extractIdeas,
  extractRelated,
  extractSteps,
  resolveUrl,
  type Entry,
  type SectionKey,
} from "@/lib/content";

const AUTHOR = {
  "@type": "Person",
  name: "Sulan Zhang",
  url: `${SITE_URL}/author/sulan`,
  sameAs: ["https://www.instagram.com/sulansart"],
  jobTitle: "Co-founder, Vyra",
};

const PUBLISHER = {
  "@type": "Organization",
  name: "Vyra",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/vyra-logo.png` },
};

function buildJsonLd(entry: Entry) {
  const url = `${SITE_URL}${entry.url}`;
  const faqs = extractFaq(entry.body);
  const sectionMeta = entry.section === "product" ? null : SECTIONS[entry.section as SectionKey];
  const schemaKind = entry.section === "product" ? "WebPage" : sectionMeta!.schema;

  const crumbs = [
    { name: "Vyra", item: SITE_URL },
    ...(sectionMeta ? [{ name: sectionMeta.label, item: `${SITE_URL}/${sectionMeta.key}` }] : []),
    ...(entry.crumbs ?? []).map((c) => ({ name: c.label, item: `${SITE_URL}${c.href}` })),
    { name: entry.title, item: url },
  ];
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };

  const graph: Record<string, unknown>[] = [breadcrumb];

  const base = {
    "@context": "https://schema.org",
    name: entry.title,
    headline: entry.title,
    description: entry.description,
    url,
    datePublished: typeof entry.data.published === "string" ? entry.data.published : entry.updated,
    dateModified: entry.updated,
    author: AUTHOR,
    publisher: PUBLISHER,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: SHARE_IMAGE.secureUrl,
  };

  const steps = schemaKind === "HowTo" ? extractSteps(entry.body) : [];
  if (schemaKind === "HowTo" && steps.length >= 2) {
    graph.push({
      ...base,
      "@type": "HowTo",
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
    });
  } else if (schemaKind === "HowTo") {
    // No usable numbered steps in the body: fall back to Article so the markup stays valid.
    graph.push({ ...base, "@type": "Article" });
  } else if (schemaKind === "DefinedTerm") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: String(entry.data.term ?? entry.title),
      description: entry.description,
      url,
      inDefinedTermSet: { "@type": "DefinedTermSet", name: "Vyra video editing glossary", url: `${SITE_URL}/glossary` },
    });
  } else if (schemaKind === "WebPage") {
    graph.push({ ...base, "@type": "WebPage" });
  } else {
    graph.push({ ...base, "@type": "Article" });
  }

  const ranked = entry.section === "best" ? extractRanked(entry.body) : [];
  if (ranked.length >= 2) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: entry.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: ranked.length,
      itemListElement: ranked.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
    });
  }

  const ideas = entry.section === "ideas" ? extractIdeas(entry.body) : [];
  if (ideas.length >= 2) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: entry.title,
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: ideas.length,
      itemListElement: ideas.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
    });
  }

  if (faqs.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  for (const r of displayedReels(entry.reels)) {
    const video = videoJsonLd(reelUrl(r.id), {
      name: r.title,
      description: `${r.title}. A real Instagram reel by Sulan Zhang (@sulansart), used as an example on "${entry.title}".`,
    });
    if (video) graph.push(video);
  }

  if (entry.video) {
    const video = videoJsonLd(new URL(entry.video, SITE_URL).href, {
      name: entry.title,
      description: entry.description,
    });
    if (video) graph.push(video);
  }

  return graph;
}

/** Show the complete opening answer before any optional media or supporting facts. */
function openingAnswer(body: string, description: string) {
  const match = body.match(/^\*\*([\s\S]+?)\*\*\s*(?:\n|$)/);
  return match
    ? { intro: match[1], body: body.slice(match[0].length).trimStart() }
    : { intro: description, body };
}

function EntryVideo({ entry }: { entry: Entry }) {
  if (!entry.video) return null;
  const { video_title: title, video_caption: caption, video_poster: poster } = entry.data;
  const described = typeof title === "string" && typeof caption === "string";
  const player = (
    <video
      className={`w-full rounded-xl border border-[var(--surface-border)] ${described ? "mx-auto max-w-[260px] shrink-0 sm:w-2/5" : "mb-10"}`}
      src={entry.video}
      poster={typeof poster === "string" ? poster : undefined}
      aria-labelledby={described ? "entry-video-title" : undefined}
      aria-describedby={described ? "entry-video-caption" : undefined}
      controls
      playsInline
      preload={poster ? "none" : "metadata"}
    />
  );
  if (!described) return player;

  return (
    <figure className="mb-10 flex flex-col gap-5 rounded-2xl bg-[var(--surface)] p-[var(--panel)] sm:flex-row sm:items-center sm:gap-8">
      <figcaption>
        <h2 id="entry-video-title" className="mb-4">{title}</h2>
        <div id="entry-video-caption">
          <Markdown source={caption} />
        </div>
      </figcaption>
      {player}
    </figure>
  );
}

function Meta({ entry }: { entry: Entry }) {
  const bits: string[] = [];
  const d = entry.data;
  if (typeof d.typical_length === "string") bits.push(`Length ${d.typical_length}`);
  if (typeof d.aspect === "string") bits.push(String(d.aspect));
  if (typeof d.difficulty === "string") bits.push(String(d.difficulty));
  if (typeof d.level === "string") bits.push(String(d.level));
  if (typeof d.reading_time === "string" || typeof d.reading_time === "number") bits.push(`${d.reading_time} min read`);
  return (
    <p className="entry-meta">
      {[entry.section === "product" ? "Product" : SECTIONS[entry.section as SectionKey].label, ...bits].join(" · ")}
    </p>
  );
}

export default function DirectoryPage({ entry }: { entry: Entry }) {
  const isIphonePage = entry.data.platform === "iphone";
  const isSupportPage = entry.data.support === true;
  const isApiPage = entry.data.api === true;
  const { intro, body: articleBody } = openingAnswer(entry.body, entry.description);
  const faqBlock = isIphonePage || isSupportPage || isApiPage ? articleBody.match(/^## FAQ[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m) : null;
  const mobileFaqs = faqBlock ? extractFaq(entry.body) : [];
  const sectionMeta = entry.section === "product" ? null : SECTIONS[entry.section as SectionKey];
  const related = extractRelated(entry.body, entry.url)
    .map(resolveUrl)
    .filter((r): r is NonNullable<typeof r> => !!r)
    .slice(0, 6);
  const jsonLd = buildJsonLd(entry);
  const reels = displayedReels(entry.reels);
  const newsletterPosts = entry.newsletter.length
    ? getNewsletterPosts().filter((p) => entry.newsletter.includes(p.slug)).slice(0, 2)
    : [];
  const crumbs = [...(sectionMeta ? [{ label: sectionMeta.label, href: `/${sectionMeta.key}` }] : []), ...(entry.crumbs ?? [])];
  const children = childLinks(entry);

  return (
    <>
      {jsonLd.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <SitePage
        sourcePage={entry.url}
        className="entry"
        trail={
          <DirectoryNav
            crumbs={crumbs}
            sourcePage={entry.url}
            iphone={isIphonePage}
            support={isSupportPage}
            cta={isApiPage ? { href: "/docs/api", label: "Read API docs" } : undefined}
          />
        }
      >
        <article>
          <header className="entry-header">
            <Meta entry={entry} />
            <h1>{entry.title}</h1>
            <div data-opening-answer><Markdown source={intro} /></div>
            {isApiPage ? (
              <p className="mt-5 text-[14px]">
                <Link href="/docs/api#get-a-key" className="font-medium text-[var(--brand-blue)] underline underline-offset-4">
                  Check API access and setup
                </Link>
              </p>
            ) : isSupportPage ? (
              <p className="mt-5 text-[14px]">
                <Link href="/app-support" className="font-medium text-[var(--brand-blue)] underline underline-offset-4">
                  Get help with this problem
                </Link>
              </p>
            ) : (
              <div className="mt-5">
                {isIphonePage ? (
                  <SitePlate label="Download Vyra on iOS" size="pearl" action={{ kind: "ios" }} />
                ) : (
                  <SitePlate label="Start editing on web" />
                )}
                <p className="mt-2 text-[14px] text-[var(--foreground-muted)]">
                  {isIphonePage ? "100 free credits for new accounts. Free exports are 720p with a watermark." : "Three-day web trial, then a paid plan. Bring your own footage."}
                </p>
              </div>
            )}
            <p className="entry-author">
              By{" "}
              <IntentLink href="/author/sulan" className="underline underline-offset-2 hover:text-[var(--foreground)]">
                Sulan Zhang
              </IntentLink>
              , co-founder of Vyra · <span className="whitespace-nowrap">Updated <time dateTime={entry.updated}>{entry.updated}</time></span>
              {entry.example && (
                <>
                  {" "}
                  · Example:{" "}
                  <a href={entry.example} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    @sulansart
                  </a>
                </>
              )}
            </p>
          </header>

          {entry.facts.length > 0 && (
            <dl className="facts">
              {entry.facts.map((f) => {
                const i = f.indexOf(":");
                const label = i > 0 ? f.slice(0, i).trim() : "";
                const value = i > 0 ? f.slice(i + 1).trim() : f;
                return (
                  <div key={f} className="min-w-0">
                    {label && (
                      <dt>{label}</dt>
                    )}
                    <dd>{value}</dd>
                  </div>
                );
              })}
            </dl>
          )}

          <EntryVideo entry={entry} />

          {faqBlock && mobileFaqs.length ? (
            <>
              <Markdown source={articleBody.slice(0, faqBlock.index)} />
              <MobileFaq
                items={mobileFaqs.map(({ q, a }) => ({ q, answer: <Markdown source={a} /> }))}
                sourcePage={entry.url}
              />
              <Markdown source={articleBody.slice((faqBlock.index ?? 0) + faqBlock[0].length)} />
            </>
          ) : <Markdown source={articleBody} />}

          <ReelStrip reels={reels} heading="Finished edits made in Vyra" />
          <NewsletterCards posts={newsletterPosts} />
        </article>

        {children.map((g) => (
          <aside key={g.heading} className="mt-16 border-t border-[var(--surface-border)] pt-10">
            <h2 className="mb-4">{g.heading}</h2>
            <ul className="flex flex-wrap gap-2">
              {g.links.map((l) => (
                <li key={l.url}>
                  <IntentLink
                    href={l.url}
                    title={l.description}
                    className="inline-block rounded-full border border-[var(--surface-border)] bg-white px-4 py-2 text-[15px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--surface-border-hover)] hover:text-[var(--brand-blue)]"
                  >
                    {l.title}
                  </IntentLink>
                </li>
              ))}
            </ul>
          </aside>
        ))}

        {related.length > 0 && (
          <aside className="mt-16 border-t border-[var(--surface-border)] pt-10">
            <h2 className="mb-4">Related</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <IntentLink
                  key={r.url}
                  href={r.url}
                  className="group block site-card p-5"
                >
                  <h3 className="mb-1 group-hover:text-[var(--brand-blue)]">
                    {r.title}
                  </h3>
                  {r.description && (
                    <p className="text-[13px] leading-relaxed text-[var(--foreground-muted)]">{r.description}</p>
                  )}
                </IntentLink>
              ))}
            </div>
          </aside>
        )}

        {isApiPage ? (
          <aside className="mt-12 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-8">
            <h2 className="mb-2">Build with the Vyra API</h2>
            <p className="mb-4 text-[15px] leading-relaxed text-[var(--foreground-muted)]">
              API access requires approval. Check the current setup, limits and API pricing before submitting footage.
            </p>
            <Link href="/docs/api" className="font-medium text-[var(--brand-blue)] underline underline-offset-4">
              Read the API docs
            </Link>
          </aside>
        ) : isSupportPage ? (
          <aside className="mt-12 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-8">
            <h2 className="mb-2">Still need help?</h2>
            <p className="mb-4 text-[15px] leading-relaxed text-[var(--foreground-muted)]">
              Keep your project and original footage. Tell us what you were trying to do, the step that stopped,
              your app version and any message shown. Crop personal details from screenshots.
            </p>
            <Link href="/app-support" className="font-medium text-[var(--brand-blue)] underline underline-offset-4">
              Contact Vyra support
            </Link>
          </aside>
        ) : <div className="mt-12 rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="mb-2">
            {isIphonePage ? "Edit your footage on iPhone" : "Try it on your own footage"}
          </h2>
          <p className="mb-5 text-[15px] text-[var(--foreground-muted)]">
            {isIphonePage
              ? "New mobile accounts get 100 free credits. Free exports are 720p with a watermark."
              : "Upload your clips, say what you want, get the edit back. 3-day free trial."}
          </p>
          {isIphonePage ? (
            <>
              <SitePlate label="Download Vyra on iOS" size="pearl" action={{ kind: "ios" }} placement="footer" />
              <p className="mt-4 text-[14px] text-[var(--foreground-muted)]">
                Editing on a computer? <Link href="/ai-video-editor-online" className="underline underline-offset-2">Try the web editor</Link> with a 3-day free trial.
              </p>
            </>
          ) : (
            <SitePlate label="Start editing with Vyra" size="long" placement="footer" />
          )}
        </div>}
      </SitePage>
    </>
  );
}
