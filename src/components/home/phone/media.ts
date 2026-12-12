import { homeMedia, HOME_MEDIA_SETS } from "@/lib/home-media";

// The phone layout's own media (below 1000 px), beside the board's list in lib/home-media.ts. New files go up with the additive
// uploader under the same prefix (landing/home-2026-12/phone/…); the hero's reel is the 3D phone's own (hero3d/video).
export const PHONE_MEDIA = {
  /** the hero's keychain alone, cut from hero-keys-candy (the eyelet's loop at the top) */
  keys: { path: "phone/keys-crop.webp", w: 400, h: 615 },
  /** Corner light, the board's top-right field cut to the phone (drawn at half the board's size, 2 px dots) */
  corner: { path: "phone/top-corner-phone.webp", w: 1160, h: 900 },
  reel: { path: `${HOME_MEDIA_SETS.hero3d}video/allnighter.mp4` },
  reelPoster: { path: `${HOME_MEDIA_SETS.hero3d}video/allnighter-poster.webp`, w: 324, h: 576 },
} as const;

/** The nine connectors as separate hanging charms (cut from apps/candy/<name>-00.webp), in the chain's order. h: the picture's height. */
export const PHONE_APPS = [
  { name: "instagram", label: "Instagram", h: 264, live: true },
  { name: "youtube", label: "YouTube", h: 256, live: true },
  { name: "drive", label: "Google Drive", h: 299, live: true },
  { name: "dropbox", label: "Dropbox", h: 278, live: true },
  { name: "notion", label: "Notion", h: 266, live: true },
  { name: "tiktok", label: "TikTok", h: 327, live: false },
  { name: "facebook", label: "Facebook", h: 274, live: false },
  { name: "gmail", label: "Gmail", h: 228, live: false },
  { name: "shopify", label: "Shopify", h: 299, live: false },
] as const;
export const APP_PIC_W = 288;
export const appPic = (name: string) => homeMedia(`phone/apps/${name}.webp`);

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
