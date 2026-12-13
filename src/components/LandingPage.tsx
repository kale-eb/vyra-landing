import SitePage from "@/components/SitePage";
import Hero from "@/components/Hero";
import Steps from "@/components/Steps";
import HowItWorks from "@/components/HowItWorks";
import MadeWithVyra from "@/components/MadeWithVyra";
import CreatorCaseStudy from "@/components/CreatorCaseStudy";
import Testimonials from "@/components/Testimonials";
import Alternatives from "@/components/Alternatives";
import Features from "@/components/Features";
import FAQ from "@/components/FAQ";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import { HOME_FAQS } from "@/components/faq-data";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase";

async function fetchUserCount(): Promise<number | null> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/rpc/public_user_count`,
      {
        method: "POST",
        headers: {
          apikey: SUPABASE_PUBLISHABLE_KEY,
          "Content-Type": "application/json",
        },
        body: "{}",
        next: { revalidate: 3600 },
      }
    );
    if (!res.ok) return null;
    const count = await res.json();
    return typeof count === "number" ? count : null;
  } catch {
    return null;
  }
}

export default async function LandingPage({
  showMobileDownload = true,
}: {
  showMobileDownload?: boolean;
}) {
  const userCount = await fetchUserCount();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SitePage
        sourcePage="/web"
        className="web-page"
        trail={
          <nav className="site-trail" aria-label="On this page">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </nav>
        }
      >
        <Hero userCount={userCount} showMobileDownload={showMobileDownload} />
        <Steps />
        <Features />
        <HowItWorks />
        <MadeWithVyra userCount={userCount} />
        <CreatorCaseStudy />
        <Testimonials showMobileDownload={showMobileDownload} />
        <Alternatives />
        <Pricing />
        <FAQ />
        <FinalCTA showMobileDownload={showMobileDownload} />
      </SitePage>
    </>
  );
}
