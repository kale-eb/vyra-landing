import NavPill from "./NavPill";
import Hero from "./sections/Hero";
import Talk from "./sections/Talk";
import Jobs from "./sections/Jobs";
import Library from "./sections/Library";
import AppsPricing from "./sections/AppsPricing";
import Reviews from "./sections/Reviews";
import Questions from "./sections/Questions";
import Closing from "./sections/Closing";
import HomeCtas from "./client/HomeCtas";
import LiveK from "./client/LiveK";
import HomeMotion from "./client/HomeMotion";
import FaventeOff from "./client/FaventeOff";
import { HOME_FONTS } from "./home-fonts";
import { QUESTIONS, answerText } from "./content";
import { fetchUserCount } from "@/lib/user-count";
import { exact, thousands } from "@/lib/user-count-format";
import "./home.css";
import "./home-phone.css";

/** The homepage: Sulan's final (Dec 11, Hedvig headings, Corner light), on a 1440 board drawn as if the window were 2016 wide. */
export default async function HomePage() {
  const creators = await fetchUserCount();
  const creatorsK = thousands(creators);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: QUESTIONS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: answerText(item.lines) },
    })),
  };
  return (
    <div className={`vh ${HOME_FONTS}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <NavPill home />
      <div className="vh-board">
        <main>
          <Hero creators={exact(creators)} />
          <Talk />
          <Jobs />
          <Library />
          <AppsPricing />
          <Reviews creatorsK={creatorsK} />
          <Questions />
        </main>
        <Closing />
      </div>
      <HomeCtas />
      <LiveK initial={creators} />
      <HomeMotion />
      <FaventeOff />
    </div>
  );
}
