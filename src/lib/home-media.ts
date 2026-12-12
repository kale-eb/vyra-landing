// The new homepage's media (Sulan's final, Dec 2026) lives in the public R2 bucket under a versioned prefix, never in this
// repository. Components ask for media by key here, so an asset is swapped by uploading a new file and changing its path in
// this list. Uploads are additive: a changed picture gets a new name (or a new prefix), and old objects stay where they are.
// NEXT_PUBLIC_HOME_MEDIA_BASE points the whole page at another copy (a custom domain, a local folder in development); its host
// must also be in next.config.ts images.remotePatterns, which reads the same variable.

export const DEFAULT_HOME_MEDIA_BASE = "https://pub-afda0198369e4e9d96b647ae8d8f963e.r2.dev/landing/home-2026-12";

export const HOME_MEDIA_BASE = (process.env.NEXT_PUBLIC_HOME_MEDIA_BASE || DEFAULT_HOME_MEDIA_BASE).replace(/\/+$/, "");

/** A file under the homepage's media prefix, by its path there. */
export function homeMedia(path: string): string {
  return `${HOME_MEDIA_BASE}/${path.replace(/^\/+/, "")}`;
}

/** Every picture the page places itself, with its intrinsic size (the files are drawn at 2x their size on the 1440 board). */
export const HOME_IMAGES = {
  "av-aly": { path: "assets/av-aly.webp", w: 160, h: 160 },
  "av-claire": { path: "assets/av-claire.webp", w: 160, h: 160 },
  "av-joshua-zloof": { path: "assets/av-joshua-zloof.webp", w: 160, h: 160 },
  "av-joshua": { path: "assets/av-joshua.webp", w: 160, h: 160 },
  "av-lauren": { path: "assets/av-lauren.webp", w: 160, h: 160 },
  "av-lea": { path: "assets/av-lea.webp", w: 160, h: 160 },
  "av-mel": { path: "assets/av-mel.webp", w: 160, h: 160 },
  "av-punchpass": { path: "assets/av-punchpass.webp", w: 256, h: 256 },
  "av-tamilore": { path: "assets/av-tamilore.webp", w: 160, h: 160 },
  "c-bubble": { path: "assets/c-bubble.webp", w: 429, h: 406 },
  "c-bulb": { path: "assets/c-bulb.webp", w: 257, h: 430 },
  "c-heart": { path: "assets/c-heart.webp", w: 429, h: 417 },
  "c-plane": { path: "assets/c-plane.webp", w: 353, h: 297 },
  "c-scissors": { path: "assets/c-scissors.webp", w: 331, h: 426 },
  "c-tile": { path: "assets/c-tile.webp", w: 390, h: 432 },
  "card-r4-light-dither-edit": { path: "assets/card-r4-light-dither-edit.webp", w: 1472, h: 1080 },
  "card-r4-light-dither-idea": { path: "assets/card-r4-light-dither-idea.webp", w: 1472, h: 1080 },
  "card-r4-light-dither-learn": { path: "assets/card-r4-light-dither-learn.webp", w: 2400, h: 1360 },
  "card-r4-light-dither-post": { path: "assets/card-r4-light-dither-post.webp", w: 1472, h: 1080 },
  "card-r4-light-dither-worked": { path: "assets/card-r4-light-dither-worked.webp", w: 1472, h: 1080 },
  "cd-chain-level-dk": { path: "assets/cd-chain-level-dk.webp", w: 2880, h: 677 },
  "ck-blue": { path: "assets/ck-blue.webp", w: 88, h: 88 },
  "ck-green": { path: "assets/ck-green.webp", w: 88, h: 88 },
  "ck-purple": { path: "assets/ck-purple.webp", w: 88, h: 88 },
  "ck-yellow": { path: "assets/ck-yellow.webp", w: 88, h: 88 },
  "dz-dark-mist-r8": { path: "assets/dz-dark-mist-r8.webp", w: 2880, h: 2632 },
  "dz-hero-r9m": { path: "assets/dz-hero-r9m.webp", w: 16, h: 2000 },
  "dz-in-300": { path: "assets/dz-in-300.webp", w: 2880, h: 600 },
  "dz-out-300": { path: "assets/dz-out-300.webp", w: 2880, h: 600 },
  "dz-talk-r9m": { path: "assets/dz-talk-r9m.webp", w: 16, h: 2672 },
  "hero-keys-candy": { path: "assets/hero-keys-candy.webp", w: 1669, h: 1692 },
  "hero-phone-candy": { path: "assets/hero-phone-candy.webp", w: 1669, h: 1692 },
  "icon-tile": { path: "assets/icon-tile.webp", w: 240, h: 238 },
  "pl-app-store-pearl-h72-press": { path: "assets/pl-app-store-pearl-h72-press.webp", w: 484, h: 176 },
  "pl-app-store-pearl-h72": { path: "assets/pl-app-store-pearl-h72.webp", w: 484, h: 176 },
  "pl-get-mcp-pro-green-w231-press": { path: "assets/pl-get-mcp-pro-green-w231-press.webp", w: 494, h: 144 },
  "pl-get-mcp-pro-green-w231": { path: "assets/pl-get-mcp-pro-green-w231.webp", w: 494, h: 144 },
  "pl-get-mcp-starter-sky-w231-press": { path: "assets/pl-get-mcp-starter-sky-w231-press.webp", w: 494, h: 144 },
  "pl-get-mcp-starter-sky-w231": { path: "assets/pl-get-mcp-starter-sky-w231.webp", w: 494, h: 144 },
  "pl-get-pro-purple-w231-press": { path: "assets/pl-get-pro-purple-w231-press.webp", w: 494, h: 144 },
  "pl-get-pro-purple-w231": { path: "assets/pl-get-pro-purple-w231.webp", w: 494, h: 144 },
  "pl-get-started-blue-h40-press": { path: "assets/pl-get-started-blue-h40-press.webp", w: 326, h: 112 },
  "pl-get-started-blue-h40": { path: "assets/pl-get-started-blue-h40.webp", w: 326, h: 112 },
  "pl-get-started-on-web-blue-h72-press": { path: "assets/pl-get-started-on-web-blue-h72-press.webp", w: 644, h: 176 },
  "pl-get-started-on-web-blue-h72": { path: "assets/pl-get-started-on-web-blue-h72.webp", w: 644, h: 176 },
  "pl-get-starter-yellow-w231-press": { path: "assets/pl-get-starter-yellow-w231-press.webp", w: 494, h: 144 },
  "pl-get-starter-yellow-w231": { path: "assets/pl-get-starter-yellow-w231.webp", w: 494, h: 144 },
  "pl-get-the-app-pearl-h72-press": { path: "assets/pl-get-the-app-pearl-h72-press.webp", w: 462, h: 176 },
  "pl-get-the-app-pearl-h72": { path: "assets/pl-get-the-app-pearl-h72.webp", w: 462, h: 176 },
  "pl-google-play-pearl-h72-press": { path: "assets/pl-google-play-pearl-h72-press.webp", w: 528, h: 176 },
  "pl-google-play-pearl-h72": { path: "assets/pl-google-play-pearl-h72.webp", w: 528, h: 176 },
  "pl-join-115k-creators-blue-h72-press": { path: "assets/pl-join-115k-creators-blue-h72-press.webp", w: 610, h: 176 },
  "pl-join-115k-creators-blue-h72": { path: "assets/pl-join-115k-creators-blue-h72.webp", w: 610, h: 176 },
  "pl-make-videos-on-desktop-blue-h72-press": { path: "assets/pl-make-videos-on-desktop-blue-h72-press.webp", w: 852, h: 176 },
  "pl-make-videos-on-desktop-blue-h72": { path: "assets/pl-make-videos-on-desktop-blue-h72.webp", w: 852, h: 176 },
  "pl-make-videos-on-your-phone-pearl-h72-press": { path: "assets/pl-make-videos-on-your-phone-pearl-h72-press.webp", w: 904, h: 176 },
  "pl-make-videos-on-your-phone-pearl-h72": { path: "assets/pl-make-videos-on-your-phone-pearl-h72.webp", w: 904, h: 176 },
  "pl-start-a-chat-blue-h72-press": { path: "assets/pl-start-a-chat-blue-h72-press.webp", w: 456, h: 176 },
  "pl-start-a-chat-blue-h72": { path: "assets/pl-start-a-chat-blue-h72.webp", w: 456, h: 176 },
  "pl-try-on-mobile-pearl-h72-press": { path: "assets/pl-try-on-mobile-pearl-h72-press.webp", w: 504, h: 176 },
  "pl-try-on-mobile-pearl-h72": { path: "assets/pl-try-on-mobile-pearl-h72.webp", w: 504, h: 176 },
  "pl-try-on-web-blue-h72-press": { path: "assets/pl-try-on-web-blue-h72-press.webp", w: 436, h: 176 },
  "pl-try-on-web-blue-h72": { path: "assets/pl-try-on-web-blue-h72.webp", w: 436, h: 176 },
  "rot-c-heart": { path: "assets/rot-c-heart.webp", w: 424, h: 421 },
  "rot-c-plane": { path: "assets/rot-c-plane.webp", w: 376, h: 263 },
  "star-ink": { path: "assets/star-ink.webp", w: 96, h: 96 },
  "top-corner": { path: "assets/top-corner.webp", w: 5120, h: 2000 },
  "wordmark": { path: "assets/wordmark.webp", w: 2400, h: 882 },
} as const;

export type HomeImageKey = keyof typeof HOME_IMAGES;

/** Folders of frames and layers the motion code loads by pattern. */
export const HOME_MEDIA_SETS = {
  /** 24-frame turntables of each candy charm: `${name}_${00..23}.webp` */
  turn: "turn/candy/",
  /** the connectors chain in layers (apps.ts) */
  apps: "apps/candy/",
  /** the live edit card's clips, cuts and reel */
  editCard: "cards/media/edit/",
  /** the live library card's covers */
  learnCard: "cards/media/learn/",
  /** the 3D hero: models, the phone screen's conversation and its reels */
  hero3d: "hero3d/",
} as const;

export function homeImage(key: HomeImageKey) {
  const image = HOME_IMAGES[key];
  return { src: homeMedia(image.path), width: image.w, height: image.h };
}
