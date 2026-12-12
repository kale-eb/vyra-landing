/**
 * The picture every page shows when its link is shared (Dec 2026): the new hero, 1200×630. A page with its own picture,
 * such as a post's cover, shows that instead. A new picture gets a new file name, so link previews that cached the old
 * one fetch it afresh; old files stay in public/ for the caches and links that still point at them.
 */
export const SHARE_IMAGE = {
  url: "/vyra-share-2026-12.jpg",
  secureUrl: "https://www.usevyra.com/vyra-share-2026-12.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Vyra, your personal content agent: its chat on an iPhone beside a keychain of charms",
};

/** The same picture for X's card. */
export const SHARE_IMAGE_TWITTER = {
  url: SHARE_IMAGE.url,
  alt: SHARE_IMAGE.alt,
  width: SHARE_IMAGE.width,
  height: SHARE_IMAGE.height,
};
