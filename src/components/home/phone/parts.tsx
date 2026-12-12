import Image from "next/image";
import { preload } from "react-dom";
import { APP_PIC_W, PHONE_APPS, appPic, phoneMedia } from "./media";

// The phone layout's own pieces (below 1000 px; .ph-only never shows on the board). Server-rendered; PhoneMotion moves them.

/** Corner light at the hero's top right, cut for the phone. */
export function PhoneCorner() {
  preload(phoneMedia("corner"), { as: "image", fetchPriority: "high", media: "(max-width: 999.98px)" });
  return <div className="ph-only ph-corner" aria-hidden="true" style={{ "--bg": `url(${phoneMedia("corner")})` } as React.CSSProperties} />;
}

/**
 * The connectors on two chains (Caleb, 2026-12-11: the swiped chain read as cut off): Live now on the first, Coming soon
 * on the second, each charm swinging on its own ring, all of them inside the window.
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
              <Image src={appPic(a.name)} width={Math.round(APP_PIC_W * 0.32)} height={Math.round(a.h * 0.32)} alt="" quality={90} draggable={false} />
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
