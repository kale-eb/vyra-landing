import HomeImg from "./HomeImg";
import Gap from "./Gap";
import { AppleIcon, DesktopIcon, PhoneIcon, PlayIcon } from "./icons";
import type { HomeImageKey } from "@/lib/home-media";
import { APP_STORE_URL } from "@/components/IosAppButton";
import { PLAY_STORE_URL } from "@/lib/campaign";

// The final's buttons: a Blender plate (round 8) with its words as real text on its face, and a picture of the same plate
// pressed into the page for :active (live.css .plate in the lab). Sizes are the board's.
const TONES = {
  blue: "#FBFBFD",
  pearl: "#2A62F0",
  yellow: "#9A6200",
  purple: "#5130C4",
  sky: "#1F4FD1",
  green: "#137A3B",
} as const;

// where the words sit on each plate height (final.py plate: the face's centre, and how far it drops when pressed)
const FACE = {
  40: { top: 3.9, h: 30, pdy: 0.76, size: 20 },
  56: { top: 11.13, h: 30, pdy: 1.06, size: 20 },
  72: { top: 13.84, h: 39, pdy: 1.37, size: 26 },
} as const;

const ICONS = { desktop: DesktopIcon, phone: PhoneIcon, apple: AppleIcon, play: PlayIcon } as const;

/** What a press does: the CTA tracker (HomeCtas) reads data-cta and data-placement. */
export type PlateAction =
  | { kind: "web"; href?: string }
  | { kind: "app" }
  | { kind: "ios" }
  | { kind: "android" }
  | { kind: "link"; href: string };

export default function Plate({
  label,
  words,
  plate,
  w,
  h,
  tone,
  action,
  placement = "header",
  icon,
  layer,
  className,
}: {
  label: string;
  words?: React.ReactNode;
  plate: HomeImageKey;
  w: number;
  h: keyof typeof FACE;
  tone: keyof typeof TONES;
  action: PlateAction;
  placement?: "navigation" | "header" | "footer";
  icon?: keyof typeof ICONS;
  layer?: string;
  /** Extra classes on the button (.dt-only, .ph-only: the board's or the phone layout's alone). */
  className?: string;
}) {
  const face = FACE[h];
  const Icon = icon ? ICONS[icon] : null;
  const href =
    action.kind === "web" ? action.href ?? "https://app.usevyra.com/signup"
    : action.kind === "app" ? "#get"
    : action.kind === "ios" ? APP_STORE_URL
    : action.kind === "android" ? PLAY_STORE_URL
    : action.href;
  const external = action.kind === "ios" || action.kind === "android";
  return (
    <a
      className={className ? `plate plate-${tone} ${className}` : `plate plate-${tone}`}
      href={href}
      aria-label={label}
      data-layer={layer ?? `Button: ${label}`}
      data-cta={action.kind === "link" ? undefined : action.kind}
      data-placement={action.kind === "link" ? undefined : placement}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={{ width: w, height: h }}
    >
      <span className="plate-face" data-layer="Face" style={{ width: w, height: h }}>
        <HomeImg k={plate} w={w + 16} h={h + 16} className="plate-pic rest" />
        <HomeImg k={`${plate}-press` as HomeImageKey} w={w + 16} h={h + 16} className="plate-pic press" hidden />
        <span
          className={Icon ? "plate-label has-icon" : "plate-label"}
          aria-hidden="true"
          style={{ top: face.top, width: w, height: face.h, color: TONES[tone], "--pdy": `${face.pdy}px` } as React.CSSProperties}
        >
          {Icon && (
            <>
              <Icon />
              <Gap w={13} />
            </>
          )}
          <span className={face.size === 26 ? "gsf g26" : "gsf g20"}>{words ?? label}</span>
        </span>
      </span>
    </a>
  );
}
