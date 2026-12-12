import Image from "next/image";
import { preload } from "react-dom";
import HomeImg from "../HomeImg";
import Plate from "../Plate";
import { APP_PIC_W, PHONE_APPS, PHONE_MEDIA, appPic, phoneMedia } from "./media";

// The phone layout's own pieces (below 1000 px; .ph-only never shows on the board). Server-rendered; PhoneMotion moves them.

/** Corner light at the hero's top right, cut for the phone. */
export function PhoneCorner() {
  preload(phoneMedia("corner"), { as: "image", fetchPriority: "high", media: "(max-width: 999.98px)" });
  return <div className="ph-only ph-corner" aria-hidden="true" style={{ "--bg": `url(${phoneMedia("corner")})` } as React.CSSProperties} />;
}

/** The keychain hanging from the top pill (no 3D phone below 1000 px). */
export function PhoneKeys() {
  const k = PHONE_MEDIA.keys;
  return (
    <div className="ph-only ph-keys" aria-hidden="true">
      <Image src={phoneMedia("keys")} width={Math.round(k.w / 2)} height={Math.round(k.h / 2)} alt="" quality={90} sizes="(min-width: 640px) 180px, 128px" draggable={false} />
    </div>
  );
}

/**
 * The phone's conversation as real bubbles, where the board has the phone: the first exchange of the hero's screen
 * (hero3d/screen/screen.json), with its reel playing in the Preview card while it is on screen.
 */
export function HeroThread() {
  const p = PHONE_MEDIA.reelPoster;
  return (
    <div className="ph-only ph-thread" aria-label="A conversation in the Vyra app" role="group">
      <div className="ph-you">
        <p className="ph-ask">make a reel from my all nighter</p>
      </div>
      <div className="ph-vy">
        <HomeImg k="icon-tile" w={32} h={32} className="ph-vy-tile" />
        <p className="ph-said">The preview is ready.</p>
      </div>
      <figure className="ph-preview">
        <figcaption className="ph-pv-head">
          <span className="ph-pv-title">Preview</span>
          <span className="ph-pv-meta">0:52 · 720 × 1280</span>
        </figcaption>
        <video
          className="ph-reel"
          src={phoneMedia("reel")}
          poster={phoneMedia("reelPoster")}
          width={p.w / 1.5}
          height={p.h / 1.5}
          muted
          loop
          playsInline
          preload="none"
          aria-label="The finished reel: a painting made through the night"
          data-ph-auto
        />
        <span className="ph-pv-btn" aria-hidden="true">
          Export &amp; save
        </span>
      </figure>
    </div>
  );
}

/** The connectors on one chain you can swipe (Live now first, then Coming soon); each charm swings on its own ring. */
export function AppChain() {
  return (
    <div className="ph-only ph-chain" aria-hidden="true">
      <div className="ph-chain-rail">
        <span className="ph-chain-line" />
        {PHONE_APPS.map((a, i) => (
          <span key={a.name} className={`ph-hang${a.live ? "" : " soon"}${i === 5 ? " first-soon" : ""}`}>
            <Image src={appPic(a.name)} width={Math.round(APP_PIC_W * 0.32)} height={Math.round(a.h * 0.32)} alt="" quality={90} draggable={false} />
          </span>
        ))}
      </div>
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

/**
 * The phone's chat bar: it stays at the foot of the window once the hero's buttons have scrolled away, and leaves at the
 * closing. The field is the hero's first ask; tapping anywhere on the bar is a tap on its Start a chat plate.
 */
export function StartBar() {
  return (
    <div className="ph-only ph-bar" data-ph-bar>
      <span className="ph-bar-field" aria-hidden="true">
        <HomeImg k="icon-tile" w={28} h={28} className="ph-bar-tile" />
        <span className="ph-bar-text">make a reel from my all nighter</span>
      </span>
      <Plate label="Start a chat" plate="pl-start-a-chat-blue-h72" w={212} h={72} tone="blue" action={{ kind: "web" }} placement="navigation" layer="Button: Start a chat (phone bar)" />
    </div>
  );
}
