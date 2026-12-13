import SitePage from "@/components/SitePage";
import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "@/components/directory/Markdown";
import { SECTIONS, SITE_URL, getEntries } from "@/lib/content";
import { SHARE_IMAGE } from "@/lib/share-image";

/* One page for the whole glossary. Each term is an anchor (#slug); the old
   /glossary/<slug> URLs redirect here. */

const meta = SECTIONS.glossary;

export const metadata: Metadata = {
  title: `${meta.title} | Vyra`,
  description: meta.description,
  alternates: { canonical: `${SITE_URL}/glossary` },
  openGraph: { type: "website", url: `${SITE_URL}/glossary`, siteName: "Vyra", title: meta.title, description: meta.description, images: [SHARE_IMAGE] },
};

export default function GlossaryPage() {
  const terms = getEntries("glossary");
  const letters = [...new Set(terms.map((t) => t.title[0].toUpperCase()))].sort();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "DefinedTermSet",
      name: "Vyra video editing glossary",
      url: `${SITE_URL}/glossary`,
      hasDefinedTerm: terms.map((t) => ({
        "@type": "DefinedTerm",
        "@id": `${SITE_URL}/glossary#${t.slug}`,
        name: String(t.data.term ?? t.title),
        description: t.description,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Vyra", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Glossary", item: `${SITE_URL}/glossary` },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
      <SitePage sourcePage="/glossary" className="glossary">
        <h1>{meta.title}</h1>
        <p className="mb-6 lead">{meta.description}</p>
        <p className="jump-list">
          {letters.map((l, i) => (
            <span key={l}>
              {i > 0 && " · "}
              <a href={`#letter-${l}`} className="hover:text-[var(--foreground)]">{l}</a>
            </span>
          ))}
          {" · "}
          {terms.length} terms
        </p>

        {letters.map((l) => (
          <section key={l} id={`letter-${l}`} className="mb-10 scroll-mt-24">
            <h2 className="mb-4">{l}</h2>
            <dl className="space-y-6">
              {terms
                .filter((t) => t.title[0].toUpperCase() === l)
                .map((t) => (
                  <div key={t.slug} id={t.slug} className="definition">
                    <dt className="font-display">
                      <a href={`#${t.slug}`} className="hover:text-[var(--brand-blue)]">{t.title}</a>
                    </dt>
                    <dd className="text-[var(--foreground-muted)]">
                      <p className="mb-2 text-[var(--foreground)]">{t.description}</p>
                      <Markdown source={t.body.replace(/^\*\*[^*]+\*\*\s*\n?/, "")} />
                    </dd>
                  </div>
                ))}
            </dl>
          </section>
        ))}

        <p className="mt-6 text-[13px] text-[var(--foreground-subtle)]">
          Put a term to work:{" "}
          <Link href="/how-to" className="underline underline-offset-2">how-to guides</Link>,{" "}
          <Link href="/formats" className="underline underline-offset-2">formats</Link>,{" "}
          <Link href="/prompts" className="underline underline-offset-2">prompts</Link>.
        </p>
      </SitePage>
    </>
  );
}
