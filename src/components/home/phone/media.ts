import { homeMedia, HOME_MEDIA_SETS } from "@/lib/home-media";

// The phone layout's own media (below 1000 px), beside the board's list in lib/home-media.ts. New files go up with the additive
// uploader under the same prefix (landing/home-2026-12/phone/…).
export const PHONE_MEDIA = {
  /** Corner light, the board's top-right field cut to the phone (drawn at half the board's size, 2 px dots) */
  corner: { path: "phone/top-corner-phone.webp", w: 1160, h: 900 },
  /** The hero still's keychain alone: hero-keys-candy (1669 x 1692) cut at 700, 183 to its strap, ring and six charms */
  keys: { path: "phone/hero-keys.webp", w: 948, h: 1452 },
} as const;

/**
 * Where that cut sits on the hero's art box (fractions of its width and height: left, top, width, height), and the strap's
 * top in the cut (fractions), the point it hangs and swings from: the board's .kc-keys pivot, 68.37 % 11.53 % of the box.
 */
export const KEYS_ON_ART = [700 / 1669, 183 / 1692, 948 / 1669, 1452 / 1692] as const;
export const KEYS_PIVOT = [0.4653, 0.0083] as const;

/**
 * The nine connectors as separate hanging charms, in the chains' order: each cut whole, eyelet and all, from its frame of the
 * board's chain (apps/candy/<name>-00.webp), centred on the point the board's rig hangs it from (motion/data.ts hang).
 * w, h: the picture; eye: how far down it the eyelet's top is (Gmail's and Dropbox's sit low, between their shapes).
 */
export const PHONE_APPS = [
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
export const appPic = (name: string) => homeMedia(`phone/apps-r2/${name}.webp`);

export const phoneMedia = (key: keyof typeof PHONE_MEDIA) => homeMedia(PHONE_MEDIA[key].path);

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
