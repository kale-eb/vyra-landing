import HomeImg from "./HomeImg";
import type { HomeImageKey } from "@/lib/home-media";

export type CharmKind = "bubble" | "bulb" | "scissors" | "plane" | "heart" | "tile";

/**
 * One of the six candy charms, drawn at [w, h] board px (narrow: the phone layout's size, HomeImg). Motion finds it by
 * data-charm (its kind) and data-turn (its turntable, for the upright pictures).
 */
export default function Charm({ kind, w, h, pic, narrow, className }: { kind: CharmKind; w: number; h: number; pic?: HomeImageKey; narrow?: string; className?: string }) {
  return (
    <span
      className={`charm-pic ${className ?? ""}`}
      style={{ "--w": `${w}px`, "--h": `${h}px` } as React.CSSProperties}
      data-turn={pic ? undefined : kind}
    >
      <HomeImg k={pic ?? (`c-${kind}` as HomeImageKey)} w={w} h={h} narrow={narrow} layer={`Charm: ${kind}`} charm={kind} />
    </span>
  );
}
