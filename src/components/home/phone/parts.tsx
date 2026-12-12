import Image from "next/image";
import { preload } from "react-dom";
import Plate from "../Plate";
import Charm, { type CharmKind } from "../Charm";
import { APP_PIC_W, PHONE_APPS, appPic, phoneMedia } from "./media";

// The phone layout's own pieces (below 1000 px; .ph-only never shows on the board). Server-rendered; PhoneMotion moves them.

/**
 * The web and app pair in fewer words on a phone (Caleb, 2026-12-12: "We can't fit that many words onto one page"), beside
 * the board's own pair (.dt-only) in the same row: the same places, the same tracking.
 */
export function PhoneCtas() {
  return (
    <>
      <Plate label="Try on web" plate="pl-try-on-web-blue-h72" w={202} h={72} tone="blue" action={{ kind: "web" }} className="ph-only" />
      <Plate label="Try on mobile" plate="pl-try-on-mobile-pearl-h72" w={236} h={72} tone="pearl" action={{ kind: "app" }} className="ph-only" />
    </>
  );
}

/** The six charms floating loose around the first page's words, at their own sizes (px) and tilts (home-phone.css .f-*). */
const FLOATS: { kind: CharmKind; w: number; h: number }[] = [
  { kind: "bulb", w: 40, h: 67 },
  { kind: "plane", w: 78, h: 66 },
  { kind: "bubble", w: 48, h: 45 },
  { kind: "scissors", w: 38, h: 49 },
  { kind: "heart", w: 64, h: 62 },
  { kind: "tile", w: 52, h: 58 },
];

/**
 * The first page's charms (Caleb, 2026-12-12: "Instead of the keychain, we have some of the charms floating around"):
 * decorative, each drifting on its own slow float; a tap gives it a little bounce (PhoneMotion).
 */
export function HeroFloats() {
  return (
    <div className="ph-only ph-floats" aria-hidden="true">
      {FLOATS.map((f) => (
        <span key={f.kind} className={`ph-float f-${f.kind}`}>
          <Charm kind={f.kind} w={f.w} h={f.h} />
        </span>
      ))}
    </div>
  );
}

/** Corner light at the hero's top right, cut for the phone. */
export function PhoneCorner() {
  preload(phoneMedia("corner"), { as: "image", fetchPriority: "high", media: "(max-width: 999.98px)" });
  return <div className="ph-only ph-corner" aria-hidden="true" style={{ "--bg": `url(${phoneMedia("corner")})` } as React.CSSProperties} />;
}

/**
 * The connectors on two chains (Caleb, 2026-12-11: the swiped chain read as cut off): Live now on the first, Coming soon
 * on the second. Each charm has a fifth of the chain and hangs whole from its own eyelet, all at one scale, so none is
 * cut and none touches its neighbour.
 */
export function AppChain() {
  const chains = [PHONE_APPS.filter((a) => a.live), PHONE_APPS.filter((a) => !a.live)];
  return (
    <div className="ph-only ph-chain" aria-hidden="true">
      {chains.map((apps, c) => (
        <div key={c} className={c ? "ph-chain-rail soon" : "ph-chain-rail"}>
          <span className="ph-chain-line" />
          {apps.map((a) => (
            <span key={a.name} className="ph-hang">
              <Image
                src={appPic(a.name)}
                width={Math.round(a.w * 0.3)}
                height={Math.round(a.h * 0.3)}
                alt=""
                quality={90}
                draggable={false}
                style={{ width: `${((a.w / APP_PIC_W) * 100).toFixed(2)}%`, marginTop: `${((-a.eye / APP_PIC_W) * 100).toFixed(2)}%` }}
              />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Page dots under a phone carousel (the motion code lights the one in view). */
export function PhoneDots({ n, of }: { n: number; of: string }) {
  return (
    <div className="ph-only ph-dots" data-dots-for={of} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} className={i === 0 ? "on" : undefined} />
      ))}
    </div>
  );
}
