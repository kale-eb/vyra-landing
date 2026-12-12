import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import { APP_PIC_W, PHONE_APPS, PHONE_MEDIA, appPic, phoneMedia } from "./media";

// The phone layout's own pieces (below 1000 px; .ph-only never shows on the board). Server-rendered; PhoneMotion moves them.

const WIDE = "(min-width: 1000px)";
const NARROW = "(max-width: 999.98px)";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
/** The keychain's first-screen width (home-phone.css .ph-keys-at): 86 % of the window, 360 px at most. */
const KEYS_SIZES = "(min-width: 640px) 360px, 86vw";

/**
 * The hero's first screen on a phone (Caleb, 2026-12-12: "title text and charms on the first page, scroll -> and then the
 * phone sim"): the hero's keychain hanging alone under the headline. It sways on a spring and goes away with the first
 * screen, a little behind the page, and never meets the phone ("i wouldnt link the keychain onto the phone"; PhoneMotion).
 * The board never downloads it: wide windows get a blank pixel and the preload is for narrow windows only.
 */
export function HeroKeys() {
  const { w, h } = PHONE_MEDIA.keys;
  const { props } = getImageProps({ src: phoneMedia("keys"), width: w, height: h, alt: "", quality: 90, sizes: KEYS_SIZES, loading: "eager", fetchPriority: "high" });
  preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: "high", media: NARROW });
  return (
    <div className="ph-only ph-keys" aria-hidden="true">
      <div className="ph-keys-at">
        <div className="ph-keys-move">
          <picture>
            <source media={WIDE} srcSet={BLANK} />
            <img {...props} alt="" draggable={false} />
          </picture>
        </div>
      </div>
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
