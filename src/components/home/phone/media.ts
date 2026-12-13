import { homeBackdrop, homeMedia, HOME_MEDIA_SETS } from "@/lib/home-media";

// The phone layout's own media (below 1000 px), beside the board's list in lib/home-media.ts. New files go up with the additive
// uploader under the same prefix (landing/home-2026-12/phone/…).
export const PHONE_MEDIA = {
  /** The hero's phone alone in the phone layout's shot (hero3d/shot.ts): the 3D scene's own frame at rest, without the eyelet */
  shot: { path: "phone/hero-phone-page.webp", w: 1200, h: 2208 },
} as const;

/**
 * The ten connectors as separate hanging charms, in the chains' order: each cut whole, eyelet and all, from its frame of the
 * board's chain (apps/candy/<name>-00.webp), centred on the point the board's rig hangs it from (motion/data.ts hang).
 * w, h: the picture; eye: how far down it the eyelet's top is (Gmail's and Dropbox's sit low, between their shapes).
 * The Photos app's charm leads the live chain (Sulan, 2026-12-12: "OMG we should make a PHOTO LIBRARY CHARM!!"): cut the same
 * way from its own render at the nine's scale (design-experiments/2026-12-mobile/final2, tools/chain10_cut.py).
 */
export const PHONE_APPS = [
  { name: "photos", label: "Your photo library", w: 246, h: 270, eye: 5, live: true },
  { name: "instagram", label: "Instagram", w: 247, h: 270, eye: 5, live: true },
  { name: "youtube", label: "YouTube", w: 293, h: 224, eye: 5, live: true },
  { name: "drive", label: "Google Drive", w: 293, h: 274, eye: 5, live: true },
  { name: "dropbox", label: "Dropbox", w: 299, h: 244, eye: 31, live: true },
  { name: "notion", label: "Notion", w: 255, h: 271, eye: 5, live: true },
  { name: "tiktok", label: "TikTok", w: 271, h: 286, eye: 5, live: false },
  { name: "facebook", label: "Facebook", w: 253, h: 264, eye: 5, live: false },
  { name: "gmail", label: "Gmail", w: 281, h: 211, eye: 53, live: false },
  { name: "shopify", label: "Shopify", w: 239, h: 287, eye: 5, live: false },
] as const;
/** The widest picture: it fills its place on the chain, and every other charm is drawn at the same scale. */
export const APP_PIC_W = 300;
/** A charm's picture at its own size (w) and at twice it (cut from the chain's 4x renders), as an img's src and srcset. */
export const appPic = (name: string, w: number) => ({
  src: homeMedia(`phone/apps-r2/${name}.webp`),
  srcSet: `${homeMedia(`phone/apps-r2/${name}.webp`)} ${w}w, ${homeMedia(`phone/sets/app-${name}-w${2 * w}.webp`)} ${2 * w}w`,
});

export const phoneMedia = (key: keyof typeof PHONE_MEDIA) => homeMedia(PHONE_MEDIA[key].path);

/**
 * Corner light, the board's top-right field cut to the phone (drawn 580 x 450, 2 px dots): the same dots in whole pixels at
 * 1x to 4x (phone/sets/top-corner-phone-wW.webp), as a CSS background and its preload.
 */
const CORNER = [580, 1160, 1740, 2320] as const;
export const phoneCorner = {
  bg: homeBackdrop(CORNER, "phone/sets", "top-corner-phone"),
  src: homeMedia("phone/sets/top-corner-phone-w1160.webp"),
  srcSet: CORNER.map((w) => `${homeMedia(`phone/sets/top-corner-phone-w${w}.webp`)} ${w / CORNER[0]}x`).join(", "),
};

/** The 24-frame Blender turntables (turn/candy), and where each still sits in its 1200 px frame square (the lab's DATA.turn). */
export const TURN_SQUARE = 1200;
export const TURN_BOX: Record<string, { box: [number, number, number, number]; w: number; h: number }> = {
  bubble: { box: [171, 194, 858, 812], w: 429, h: 406 },
  bulb: { box: [343, 171, 514, 861], w: 257, h: 430 },
  scissors: { box: [260, 171, 662, 852], w: 331, h: 426 },
  plane: { box: [234, 403, 706, 594], w: 353, h: 297 },
  heart: { box: [171, 183, 858, 834], w: 429, h: 417 },
};
export const turnFrame = (name: string, i: number) => homeMedia(`${HOME_MEDIA_SETS.turn}${name}_${String(i).padStart(2, "0")}.webp`);
