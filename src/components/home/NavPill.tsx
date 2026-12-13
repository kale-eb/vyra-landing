import Link from "next/link";
import HomeImg from "./HomeImg";
import Plate from "./Plate";
import PillShadow from "./client/PillShadow";
import PhoneMenu from "./phone/PhoneMenu";
import { PILL_FONTS } from "./fonts";
import "./nav-pill.css";

// Sulan's final's two top pills (the menu, and Log in / Get started), fixed to the window (Caleb, Dec 9: "Keep the top pill
// always visible during scroll"). On the homepage they sit where the hero has them; elsewhere (the blog) the same pills sit
// at the same place over the page. Blog is added after Pricing (Caleb, Dec 12); the final's menu has no Blog.
// The page's anchors are relative to the homepage, so the pills work from any page.
const LINKS = [
  { href: "/#how", label: "How it works" },
  { href: "/#apps", label: "Connectors" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
];

export default function NavPill({ home = false }: { home?: boolean }) {
  return (
    <header className={`vpill ${PILL_FONTS}`} data-layer="Top bars">
      <PillShadow />
      <nav className="vpill-left" data-layer="Top bar, left" aria-label="Main">
        <div className="vpill-face" data-layer="Navigation">
          {home ? (
            <a className="vpill-logo" data-layer="Logo" href="#top" aria-label="vyra, back to the top">
              <HomeImg k="icon-tile" w={32} h={32} className="vpill-icon" narrow="30px" priority />
              <span className="gsf vpill-name">vyra</span>
            </a>
          ) : (
            <Link className="vpill-logo" data-layer="Logo" href="/" aria-label="vyra home">
              <HomeImg k="icon-tile" w={32} h={32} className="vpill-icon" narrow="30px" />
              <span className="gsf vpill-name">vyra</span>
            </Link>
          )}
          {LINKS.map((l) =>
            home && l.href.startsWith("/#") ? (
              <a key={l.href} className="lnk vpill-link" href={l.href.slice(1)}>
                {l.label}
              </a>
            ) : (
              <Link key={l.href} className="lnk vpill-link" href={l.href}>
                {l.label}
              </Link>
            ),
          )}
        </div>
      </nav>
      <div className="vpill-right" data-layer="Top bar, right">
        <div className="vpill-face vpill-account" data-layer="Account">
          <a className="lnk vpill-link" href="https://app.usevyra.com/login">
            Log in
          </a>
          <Plate label="Get started" plate="pl-get-started-blue-h40" w={147} h={40} tone="blue" action={{ kind: "web" }} placement="navigation" />
          {/* the phone layout hides the plans (home-phone.css), so its menu has no Pricing (Sulan, 2026-12-12: "can we lowk
              hide pricing on mobile?") */}
          <PhoneMenu
            links={LINKS.filter((l) => l.href !== "/#pricing").map((l) => ({ label: l.label, href: home && l.href.startsWith("/#") ? l.href.slice(1) : l.href }))}
            login="https://app.usevyra.com/login"
          />
        </div>
      </div>
    </header>
  );
}
