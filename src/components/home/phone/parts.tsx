import { preload } from "react-dom";
import Plate from "../Plate";
import { askSizes } from "@/lib/home-media";
import { APP_PIC_W, PHONE_APPS, appPic, phoneCorner } from "./media";
import { CHAIN_RX, CHAIN_RY, CHAIN_SAG, chainDip } from "./chain";

// The phone layout's own pieces (below 1000 px; .ph-only never shows on the board). Server-rendered; PhoneMotion moves them.

/**
 * The first screen's calls on a phone: the two stores up front, since whoever lands here on a phone is most likely there to
 * download (Sulan, 2026-12-12: "push forward 'download on app store or download on google play' as the two buttons ...
 * instead of also having the web thing there"), beside the board's own pair (.dt-only) in the same row: the same places,
 * the same tracking. The web goes under them as a small link (PhoneWebLink).
 */
export function PhoneCtas() {
  return (
    <>
      <Plate label="Download on the App Store" words="App Store" plate="pl-app-store-pearl-h72" w={226} h={72} tone="pearl" icon="apple" action={{ kind: "ios" }} className="ph-only" />
      <Plate label="Get it on Google Play" words="Google Play" plate="pl-google-play-pearl-h72" w={248} h={72} tone="pearl" icon="play" action={{ kind: "android" }} className="ph-only" />
    </>
  );
}

/** The web, demoted to a small link under the store buttons on a phone (Sulan: "place as a link under the buttons 'or try on web'"). */
export function PhoneWebLink({ placement }: { placement: "header" | "footer" }) {
  return (
    <a className="ph-only ph-web sans" href="https://app.usevyra.com/signup" data-cta="web" data-placement={placement} data-layer="Or try on web">
      or try on web
    </a>
  );
}

/** Corner light at the hero's top right, cut for the phone. */
export function PhoneCorner() {
  preload(phoneCorner.src, { as: "image", imageSrcSet: phoneCorner.srcSet, fetchPriority: "high", media: "(max-width: 999.98px)" });
  return <div className="ph-only ph-corner" aria-hidden="true" style={{ "--bg": phoneCorner.bg } as React.CSSProperties} />;
}

/**
 * The connectors on two chains (Caleb, 2026-12-11: the swiped chain read as cut off): Live now on the first, Coming soon
 * on the second. Each charm has a sixth of the chain (six live since the Photos app's charm joined them, Dec 12) and hangs
 * whole from its own eyelet, all at one scale, so none is cut and none touches its neighbour. Each chain dips like the board's (Sulan, 2026-12-12: "it should have a slight dip in
 * these chains, like smiles instead of straight lines"): the bottom of a wide ellipse through both ends of the rail, and
 * every charm hangs from the point of the curve above it (--dip, CHAIN_DIP; PhoneMotion measures it again on the page).
 * Gmail's and Dropbox's eyelets sit low, between their shapes, so their strings run on down to them (--eye) and their
 * tops line up with the others' ("they're too tall / high up compared to the rest").
 */
/** A charm's drawn width: its share of a hang, a sixth of the chain (home-phone.css .ph-hang), at most 96 px. */
const hangSizes = (w: number) => askSizes(`(min-width: 648px) ${Math.ceil((96 * w) / APP_PIC_W)}px, calc((100vw - 72px) / 6 * ${+(w / APP_PIC_W).toFixed(4)})`);

/** Where each charm hangs across a phone's rail (a sixth of it each, the rail 16 px in from both sides), before PhoneMotion measures. */
const hangShare = (i: number, n: number) => {
  const W = 443, inner = W - 32, w = (inner - 40) / 6, row = n * w + (n - 1) * 8, x0 = 16 + (inner - row) / 2;
  return (x0 + w / 2 + i * (w + 8)) / W;
};

export function AppChain() {
  const chains = [PHONE_APPS.filter((a) => a.live), PHONE_APPS.filter((a) => !a.live)];
  return (
    <div className="ph-only ph-chain" aria-hidden="true">
      {chains.map((apps, c) => (
        <div key={c} className={c ? "ph-chain-rail soon" : "ph-chain-rail"}>
          <svg className="ph-chain-line" width="100%" height="48" aria-hidden="true">
            <ellipse cx="50%" cy={14 + CHAIN_SAG - CHAIN_RY} rx={`${CHAIN_RX * 50}%`} ry={CHAIN_RY} />
          </svg>
          {apps.map((a, i) => (
            <span
              key={a.name}
              className="ph-hang"
              style={{ "--dip": `${chainDip(hangShare(i, apps.length)).toFixed(1)}px`, "--eye": a.eye } as React.CSSProperties}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                {...appPic(a.name, a.w)}
                sizes={hangSizes(a.w)}
                width={Math.round(a.w * 0.3)}
                height={Math.round(a.h * 0.3)}
                alt=""
                loading="lazy"
                decoding="async"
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
