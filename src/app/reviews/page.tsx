import type { CSSProperties } from "react";
import { REVIEW_COLUMNS, TINTS } from "@/components/home/content";
import HomeImg from "@/components/home/HomeImg";
import SitePage, { PageTitle } from "@/components/SitePage";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/content";
import reviews from "@/content/reviews.json";

/* Reviews page. Reads src/content/reviews.json. Ships only when at least one
   review with permission is present; otherwise it 404s and stays out of the
   sitemap. Shape: { name, handle?, url?, role, quote, rating?, date, format? } */

type Review = {
  name: string;
  handle?: string;
  url?: string;
  role: string;
  quote: string;
  rating?: number;
  date: string;
  format?: string;
  title?: string;
  source?: string;
  followers?: string;
  disclosure?: string;
  markup?: boolean;
};

const DESCRIPTION = "What creators say after editing real footage with Vyra: quotes from vloggers, podcasters, founders, and artists, with names and links.";

export const metadata: Metadata = {
  title: "Vyra reviews from creators | Vyra",
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/reviews` },
  robots: (reviews as Review[]).length ? undefined : { index: false, follow: true },
};

export default function ReviewsPage() {
  const items = reviews as Review[];
  if (!items.length) notFound();
  // Google doesn't allow review markup for reviews collected from other sites (App Store, press),
  // so only reviews given to us directly go into the structured data.
  // Opt in per review with "markup": true, for independent reviews left with us directly.
  const firstParty = items.filter((r) => r.markup === true);
  const rated = firstParty.filter((r) => typeof r.rating === "number");
  const avg = rated.length ? rated.reduce((s, r) => s + (r.rating ?? 0), 0) / rated.length : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Vyra",
    url: SITE_URL,
    ...(avg
      ? { aggregateRating: { "@type": "AggregateRating", ratingValue: avg.toFixed(1), ratingCount: rated.length, bestRating: 5 } }
      : {}),
    review: firstParty.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name, ...(r.url ? { url: r.url } : {}) },
      reviewBody: r.quote,
      datePublished: r.date,
      ...(typeof r.rating === "number" ? { reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 } } : {}),
    })),
  };
  return (
    <>
      {firstParty.length > 0 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <SitePage sourcePage="/reviews" className="site-wide reviews-page">
        <PageTitle label="Reviews" charm="heart">What creators say about Vyra</PageTitle>
        <p className="mb-10 lead">{DESCRIPTION}</p>
        <div className="review-list">
          {items.map((review, index) => <ReviewCard review={review} key={index} />)}
        </div>
      </SitePage>
    </>
  );
}

const creators = REVIEW_COLUMNS.flat();

function ReviewCard({ review: r }: { review: Review }) {
  const creator = creators.find((c) => c.name === r.name);
  const tint = TINTS[creator?.tint ?? "purple"];
  return (
    <blockquote
      className="review-card"
      style={{ "--tint": tint.top, "--line": tint.line, "--base": tint.base } as CSSProperties}
    >
      {r.title && <p className="mb-2 font-medium">{r.title}</p>}
      <p>&ldquo;{r.quote}&rdquo;</p>
      <footer>
        {creator && <HomeImg k={creator.avatar} w={42} h={42} narrow="42px" />}
        <div>
          {r.url ? (
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--foreground)] underline underline-offset-2">
              {r.name}
            </a>
          ) : (
            <span className="font-medium text-[var(--foreground)]">{r.name}</span>
          )}
          {r.handle ? ` (${r.handle})` : ""} · {r.role}
          {r.followers ? ` · ${r.followers}` : ""}
          {r.format ? ` · ${r.format}` : ""}
          {r.disclosure && <span className="mt-1 block italic">{r.disclosure}</span>}
        </div>
      </footer>
    </blockquote>
  );
}
