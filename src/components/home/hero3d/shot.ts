// The phone layout's own shot of the hero phone (Caleb, 2026-12-12: "the phone is sooo tilted and sooo off centered"):
// the phone alone, close to upright and turned a little so it still reads as 3D, in the middle of a box that just holds
// it (its own page fills the window with it: "The phone should be bigger"), through the board's lens. No three.js here:
// the flat phone (no WebGL) reads it too.

/** The art box on a phone in the scene's px (home-phone.css #hero-art draws it in these proportions). */
export const PHONE_BOX = [350, 644] as const;
/** The room (px) around the box the canvas keeps for the phone's bob. */
export const PHONE_ROOM = 16;
/** The phone's pose (degrees): a few degrees of roll, a little turn and lean. */
export const PHONE_POSE = { roll: -4, yaw: -12, pitch: 3 } as const;
/**
 * The screen's corners (TL, TR, BR, BL) in the box's px with the phone at rest: the 3D scene's screenQuad() in this shot,
 * where the flat phone lays the conversation over the still (phone/hero-phone-page.webp, the scene's own frame at rest).
 */
export const PHONE_QUAD: readonly [number, number][] = [
  [69.1, 42.77],
  [317.06, 51.78],
  [282.39, 605.14],
  [39.32, 580.09],
];

/**
 * The phone layout's hero with the keychain (Sulan, 2026-12-12, round 1 option 2: "i think i like 2 the most"): the board's own
 * shot, the leaning phone with its keychain on its corner, in the board's art box (board px) drawn at the window's width, and
 * the room (board px) the canvas keeps around the box for the phone's bob and the keychain's swing.
 */
export const KEYS_BOX = [618, 626] as const;
export const KEYS_ROOM = 56;
