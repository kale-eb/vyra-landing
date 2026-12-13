import SitePlan from "@/components/SitePlan";
import SitePage from "@/components/SitePage";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/content";
import { SHARE_IMAGE } from "@/lib/share-image";

import { PLANS, PRICING_FAQ as FAQ } from "@/content/pricing";

const TITLE = "AI video editing pricing for web and MCP plans";
const DESCRIPTION =
  "Compare Vyra monthly web plans. Bring your own AI from $24/month or use built-in AI from $54/month. The web app has a 3-day free trial.";

export const metadata: Metadata = {
  title: `${TITLE} | Vyra`,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/pricing` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pricing`,
    siteName: "Vyra",
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function PricingPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Vyra",
      image: SHARE_IMAGE.secureUrl,
      description: DESCRIPTION,
      brand: { "@type": "Brand", name: "Vyra" },
      offers: PLANS.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: String(p.price),
        priceCurrency: "USD",
        url: `${SITE_URL}/pricing`,
        description: `${p.ai}. ${p.credits}, ${p.storage}, ${p.exports}, ${p.quality}.`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Vyra", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Pricing", item: `${SITE_URL}/pricing` },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
      <SitePage sourcePage="/pricing" className="site-wide pricing-page">
        <header className="price-intro">
          <h1>Pricing</h1>
          <p className="lead">
            Prices are in USD, billed monthly. Bring the AI you already pay for, or use ours. The web app has a 3-day free trial, cancel anytime.
          </p>
        </header>

        <div className="plan-grid">
          {PLANS.map((p) => <SitePlan plan={p} key={p.name} />)}
        </div>

        <section className="price-faq">
          <h2 className="mb-6">FAQ</h2>
          <div className="questions">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary><h3>{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-10 text-center text-[15px] text-[var(--foreground-muted)]">
          Compare plans against other editors on{" "}
          <Link href="/compare" className="underline underline-offset-2">
            /compare
          </Link>{" "}
          or see how the MCP plans work on{" "}
          <Link href="/mcp" className="underline underline-offset-2">
            /mcp
          </Link>
          .
        </p>
      </SitePage>
    </>
  );
}
