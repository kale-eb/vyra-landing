import Link from "next/link";
import Gap from "../Gap";
import Plate from "../Plate";
import Charm from "../Charm";
import HomeImg from "../HomeImg";
import { phoneZoom } from "@/lib/home-media";
import { DOCK } from "../content";
import { footerLinks } from "@/lib/footer-links";
import FootToggle from "../phone/FootToggle";
import { PhoneWebLink } from "../phone/parts";

const COLUMNS = [
  { title: "Product", links: footerLinks.product },
  { title: "Resources", links: footerLinks.resources },
  { title: "Directory", links: footerLinks.directory },
  { title: "Video ideas", links: footerLinks.ideas },
];

/**
 * The closing: the call, the dock of charms, the store buttons, then the footer and the name in candy. On a phone the two
 * stores lead and the web is a small link under them (Sulan, 2026-12-12: "on mobile, can we push forward app store and
 * google play and demote the web situation?").
 */
export default function Closing() {
  return (
    <div className="vs vs-closing" data-layer="Closing and footer">
      <div className="closing" data-layer="Closing" id="get">
        <div className="the-call" data-layer="The call">
          <h2 className="lines serif s60" data-layer="Heading">
            <span className="ln">Your content, start to finish</span>
          </h2>
          <Gap h={80} />
          <div className="dock" data-layer="The dock">
            {DOCK.map((d) => (
              <div key={d.label} className="dock-item" data-layer={d.label}>
                <span className="charm-slot dock-slot" data-layer={`Charm: ${d.charm}`}>
                  <Charm kind={d.charm} w={d.size[0]} h={d.size[1]} narrow={phoneZoom(d.size[0], 0.5, 0.7)} />
                </span>
              </div>
            ))}
          </div>
          <Gap h={64} />
          <div className="cta-row" data-layer="Buttons">
            <Plate label="Get started on web" plate="pl-get-started-on-web-blue-h72" w={306} h={72} tone="blue" action={{ kind: "web" }} placement="footer" className="dt-only" />
            <Plate label="App Store" plate="pl-app-store-pearl-h72" w={226} h={72} tone="pearl" icon="apple" action={{ kind: "ios" }} placement="footer" />
            <Plate label="Google Play" plate="pl-google-play-pearl-h72" w={248} h={72} tone="pearl" icon="play" action={{ kind: "android" }} placement="footer" />
          </div>
          <PhoneWebLink placement="footer" />
        </div>
        <Gap h={224} />
        <footer className="foot">
        <nav className="foot-links" data-layer="Footer links" aria-label="Footer">
          {COLUMNS.map((c) => (
            <div key={c.title} className="foot-col" data-layer={c.title}>
              <h3 className="sans b22 ink w600">
                <FootToggle title={c.title} />
              </h3>
              <Gap h={18} />
              <ul className="foot-list" id={`foot-${c.title.toLowerCase().replace(/\W+/g, "-")}`}>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link className="lnk sans b22 muted" href={l.href}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Gap h={80} />
        <div className="the-name" data-layer="The name">
          <HomeImg k="wordmark" w={1200} h={441} className="wordmark" alt="vyra" layer="vyra, in candy" narrow="(min-width: 640px) 680px, calc(100vw - 32px)" />
        </div>
        <Gap h={40} />
        <div className="foot-row" data-layer="Footer">
          <span className="sans b22 muted">© 2026 Vyra</span>
          <div className="foot-inline">
            <a className="lnk sans b22 muted" href="https://www.instagram.com/app.usevyra/">
              Instagram
            </a>
            <a className="lnk sans b22 muted" href="https://www.youtube.com/@VyraVideo">
              YouTube
            </a>
            <a className="lnk sans b22 muted" href="https://discord.com/invite/mFWxyvg4Nj">
              Discord
            </a>
          </div>
          <div className="foot-inline">
            <Link className="lnk sans b22 muted" href="/terms">
              Terms
            </Link>
            <Link className="lnk sans b22 muted" href="/privacy">
              Privacy
            </Link>
            <a className="lnk sans b22 muted" href="https://app.usevyra.com/login">
              Log in
            </a>
            <a className="lnk sans b22 muted" href="https://app.usevyra.com/signup" data-cta="web" data-placement="footer">
              Sign up
            </a>
          </div>
        </div>
        <Gap h={56} />
        </footer>
      </div>
    </div>
  );
}
