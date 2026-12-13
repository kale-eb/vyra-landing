// The new homepage's media (Sulan's final, Dec 2026) lives in the public R2 bucket under a versioned prefix, never in this
// repository. Components ask for media by key here, so an asset is swapped by uploading a new file and changing its path in
// this list. Uploads are additive: a changed picture gets a new name (or a new prefix), and old objects stay where they are.
// NEXT_PUBLIC_HOME_MEDIA_BASE points the whole page at another copy (a custom domain, a local folder in development); its host
// must also be in next.config.ts images.remotePatterns, which reads the same variable.

export const DEFAULT_HOME_MEDIA_BASE = "https://pub-afda0198369e4e9d96b647ae8d8f963e.r2.dev/landing/home-2026-12";

export const HOME_MEDIA_BASE = (process.env.NEXT_PUBLIC_HOME_MEDIA_BASE || DEFAULT_HOME_MEDIA_BASE).replace(/\/+$/, "");

/**
 * Files made after the last upload (Sulan, 2026-12-12: the Photos app's charm on the connectors chain, the board's and the
 * phone's), served from this checkout's public/home-media/ under the same paths until they go up to the bucket; then this
 * list goes.
 */
const NOT_UPLOADED = [/^apps\/candy10(-x4)?\//, /^assets\/sets\/cd-chain-photos-dk-/, /^assets\/sets\/dz-(in|out)-150-/, /^phone\/apps-r2\/photos\.webp$/, /^phone\/sets\/app-photos-/];

/** A file under the homepage's media prefix, by its path there. */
export function homeMedia(path: string): string {
  const p = path.replace(/^\/+/, "");
  return NOT_UPLOADED.some((r) => r.test(p)) ? `/home-media/${p}` : `${HOME_MEDIA_BASE}/${p}`;
}

/**
 * Every picture the page places itself, as the widths it is kept at (assets/sets/KEY-wWIDTH.webp): 1x to 4x of the largest
 * size the page draws it at (board px), each made once from the lab's original and served as is (no optimizer pass), so a
 * phone at 3x or a window zoomed to 200 % gets a picture drawn for it. A set stops short of 4x where its source does: the
 * 160 px avatars, the hero's two layers (the 2000 px render) and the wordmark (its render, 2.5x of 1200).
 */
export const HOME_IMAGES = {
  "av-aly": [56, 112, 160],
  "av-claire": [56, 112, 160],
  "av-joshua-zloof": [56, 112, 168, 224],
  "av-joshua": [56, 112, 160],
  "av-lauren": [56, 112, 168, 224],
  "av-lea": [56, 112, 160],
  "av-mel": [56, 112, 168, 224],
  "av-punchpass": [56, 112, 168, 224],
  "av-tamilore": [56, 112, 168, 224],
  "c-bubble": [127, 254, 381, 508],
  "c-bulb": [75, 150, 225, 300],
  "c-heart": [115, 230, 345, 460],
  "c-plane": [133, 266, 399, 532],
  "c-scissors": [87, 174, 261, 348],
  "c-tile": [87, 174, 261, 348],
  "card-r4-light-dither-edit": [736, 1472, 2208, 2944],
  "card-r4-light-dither-idea": [736, 1472, 2208, 2944],
  "card-r4-light-dither-learn": [1200, 2400, 3600, 4800],
  "card-r4-light-dither-post": [736, 1472, 2208, 2944],
  "card-r4-light-dither-worked": [736, 1472, 2208, 2944],
  "cd-chain-photos-dk": [2880, 5760],
  "ck-blue": [22, 44, 66, 88],
  "ck-green": [22, 44, 66, 88],
  "ck-purple": [22, 44, 66, 88],
  "ck-yellow": [22, 44, 66, 88],
  "dz-dark-mist-r8": [1440, 2880, 4320, 5760],
  "dz-in-300": [1440, 2880, 4320, 5760],
  "dz-out-300": [1440, 2880, 4320, 5760],
  "dz-in-150": [1440, 2880, 4320, 5760],
  "dz-out-150": [1440, 2880, 4320, 5760],
  "hero-keys-candy": [618, 1236, 1669],
  "hero-phone-candy": [618, 1236, 1669],
  "icon-tile": [32, 64, 96, 128],
  "rot-c-heart": [96, 192, 288, 384],
  "rot-c-plane": [112, 224, 336, 448],
  "star-ink": [24, 48, 72, 96],
  "top-corner": [2560, 5120, 7680, 10240],
  "wordmark": [1200, 2400, 3022],
} as const;

/** The two dither fades drawn stretched over their section (background-size 100% 100%): one file each. */
export const HOME_FADES = {
  "dz-hero-r9m": "assets/dz-hero-r9m.webp",
  "dz-talk-r9m": "assets/dz-talk-r9m.webp",
} as const;

export type HomeImageKey = keyof typeof HOME_IMAGES;

/**
 * The buttons’ plates (Plate): Blender’s pictures of each plate at rest and pressed, rendered at 4x (the lab’s renders/buttons)
 * and kept at 1x to 4x of the plate’s box and margin, so a phone at 3x or a window zoomed to 200 % gets a picture drawn for it.
 */
export const HOME_PLATES = [
  "pl-app-store-pearl-h72",
  "pl-get-mcp-pro-green-w231",
  "pl-get-mcp-starter-sky-w231",
  "pl-get-pro-purple-w231",
  "pl-get-started-blue-h40",
  "pl-get-started-on-web-blue-h72",
  "pl-get-starter-yellow-w231",
  "pl-get-the-app-pearl-h72",
  "pl-google-play-pearl-h72",
  "pl-join-115k-creators-blue-h72",
  "pl-make-videos-on-desktop-blue-h72",
  "pl-make-videos-on-your-phone-pearl-h72",
  "pl-start-a-chat-blue-h72",
  "pl-try-on-mobile-pearl-h72",
  "pl-try-on-web-blue-h72",
] as const;

export type HomePlateKey = (typeof HOME_PLATES)[number];

/** A plate’s picture, by density, served as drawn (no optimizer pass): the 2x file is the plain source. */
export function homePlate(key: HomePlateKey, pressed = false) {
  const file = (n: number) => homeMedia(`assets/plates/${key}${pressed ? "-press" : ""}-x${n}.webp`);
  return { src: file(2), srcSet: [1, 2, 3, 4].map((n) => `${file(n)} ${n}x`).join(", ") };
}

/** Folders of frames and layers the motion code loads by pattern. */
export const HOME_MEDIA_SETS = {
  /** 24-frame turntables of each candy charm: `${name}_${00..23}.webp` */
  turn: "turn/candy/",
  /** the connectors chain in layers (apps.ts): ten charms since Dec 12, the Photos app's added */
  apps: "apps/candy10/",
  /** the live edit card's clips, cuts and reel */
  editCard: "cards/media/edit/",
  /** the live library card's covers */
  learnCard: "cards/media/learn/",
  /** the 3D hero: models, the phone screen's conversation and its reels */
  hero3d: "hero3d/",
} as const;

const setFile = (folder: string, key: string, w: number) => homeMedia(`${folder}/${key}-w${w}.webp`);

/** A picture's set as an img's src (its 2x file) and srcset (every width): sizes decides which one a screen loads. */
export function homeImage(key: HomeImageKey) {
  const set: readonly number[] = HOME_IMAGES[key];
  return { src: setFile("assets/sets", key, set[Math.min(1, set.length - 1)]), srcSet: set.map((w) => `${setFile("assets/sets", key, w)} ${w}w`).join(", ") };
}

/**
 * A dither drawn as a CSS background at its own size (background-size: the set's first width): image-set() of the set, each
 * file the same dots in whole pixels, so every density shows exact dots.
 */
export function homeBackdrop(set: readonly number[], folder: string, key: string) {
  return `image-set(${set.map((w) => `url(${setFile(folder, key, w)}) ${w / set[0]}x`).join(", ")})`;
}

/** A board dither (dz-in-300, dz-out-300, dz-dark-mist-r8; the phone's shorter turns dz-in-150, dz-out-150) as a CSS background. */
export const homeDither = (key: "dz-in-300" | "dz-out-300" | "dz-in-150" | "dz-out-150" | "dz-dark-mist-r8") => homeBackdrop(HOME_IMAGES[key], "assets/sets", key);

/**
 * How wide a picture of w board px is drawn from 1000 px up: the board's zoom (--vh-zoom, the root layout's boot script) is 1
 * from 2016 px, the window / 2016 from 1440, and at most 0.726 in between.
 */
export const boardSizes = (w: number) => `(min-width: 2016px) ${w}px, (min-width: 1440px) ${+(w / 20.16).toFixed(3)}vw, ${Math.ceil(w * 0.726)}px`;

/** A picture the phone layout zooms (home-phone.css): drawn at w × z below 640 px and w × zt from 640 px (the tablet tier). */
export const phoneZoom = (w: number, z: number, zt = z) =>
  z === zt ? `${Math.ceil(w * z)}px` : `(min-width: 640px) ${Math.ceil(w * zt)}px, ${Math.ceil(w * z)}px`;

/**
 * A sizes attribute for one of these sets, from the sizes the picture is drawn at. Chromium keeps the smaller of two files
 * unless the screen's density reaches their geometric mean, so a 4x screen can get a 3x file (and a 3x one a 2x file, √1.5
 * short). Asking for √1.5 more lands it on the file drawn for the screen; Safari, which takes the first file that is enough,
 * goes at most one size up.
 */
export const askSizes = (sizes: string) =>
  sizes
    .split(/,\s*/)
    .map((part) =>
      part
        .replace(/calc\((.*)\)$/, (_, e: string) => `calc((${e}) * 1.225)`)
        .replace(/(^|\s)([\d.]+)(px|vw)$/, (_, s: string, n: string, u: string) => `${s}${+(+n * 1.225).toFixed(2)}${u}`),
    )
    .join(", ");

/** sizes for below 1000 px (the phone layout), each of its own conditions joined to that one. */
export const narrowSizes = (sizes: string) =>
  sizes
    .split(/,\s*/)
    .map((part) => (part.startsWith("(") ? `(max-width: 999.98px) and ${part}` : `(max-width: 999.98px) ${part}`))
    .join(", ");
