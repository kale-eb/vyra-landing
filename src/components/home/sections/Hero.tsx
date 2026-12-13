import HomeImg from "../HomeImg";
import Gap from "../Gap";
import Plate from "../Plate";
import HeroArt from "../client/HeroArt";
import { homeMedia, phoneZoom, HOME_FADES } from "@/lib/home-media";
import { HERO_FACES } from "../content";
import { PhoneCorner, PhoneCtas, PhoneWebLink } from "../phone/parts";
import PhoneMotion from "../phone/PhoneMotion";

/**
 * 1 · The first screen: the headline, the two calls, the creators, and the phone with its keychain. On a phone (Sulan,
 * 2026-12-12, round 1 option 2: "i think i like 2 the most") the board's art comes first, the leaning phone with its keychain
 * at the column's width, its screen scrolling by itself, then the words, centred, and the two stores with the web as a small
 * link under them (PhoneCtas, PhoneWebLink),
 * on one ground that turns to the talk's mist with no line between them (home-phone.css).
 */
export default function Hero({ creators }: { creators: string }) {
  return (
    <section className="vs vs-hero" data-layer="1 Hero" id="top">
      <div className="bleed bleed-hero" aria-hidden="true" style={{ "--bg": `url(${homeMedia(HOME_FADES["dz-hero-r9m"])})` } as React.CSSProperties} data-layer="Dither ground" />
      <div className="hero-top" aria-hidden="true" data-layer="Top dither">
        <HomeImg k="top-corner" w={2560} h={1000} priority wide />
      </div>
      <PhoneCorner />
      <div className="hero-art-at" data-layer="Hero art">
        <div className="hero-stage">
          <HeroArt />
        </div>
      </div>
      <div className="hero-copy" data-layer="Copy">
        <h1 className="lines serif s96 hero-h1" data-layer="Headline">
          <span className="ln">
            <span className="lni">Your personal </span>
          </span>
          <span className="ln">
            <span className="lni">content agent</span>
          </span>
        </h1>
        <Gap h={28} />
        <p className="sans b24 ink hero-sub" data-layer="What it does">
          <span className="ln">A whole content team that lives in one chat</span>
        </p>
        <Gap h={36} />
        <div className="cta-row" data-layer="Buttons">
          <Plate label="Get started on web" plate="pl-get-started-on-web-blue-h72" w={306} h={72} tone="blue" action={{ kind: "web" }} className="dt-only" />
          <Plate label="Get the app" plate="pl-get-the-app-pearl-h72" w={215} h={72} tone="pearl" action={{ kind: "app" }} className="dt-only" />
          <PhoneCtas />
        </div>
        <PhoneWebLink placement="header" />
        <Gap h={40} />
        <div className="signups" data-layer="Sign-ups">
          <div className="faces" data-layer="Faces" aria-hidden="true">
            {HERO_FACES.map((k, i) => (
              <span key={k} className="face-at" style={{ left: i * 30 }}>
                <HomeImg k={k} w={44} h={44} className="face-pic" narrow={phoneZoom(44, 0.75)} />
              </span>
            ))}
          </div>
          <p className="sans b24 ink">
            <span className="live-n">{creators}</span> creators and counting
          </p>
        </div>
      </div>
      <PhoneMotion />
    </section>
  );
}
