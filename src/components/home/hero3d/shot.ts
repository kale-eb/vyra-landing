// The phone layout's own shot of the hero phone (Caleb, 2026-12-12: "the phone is sooo tilted and sooo off centered"):
// the phone alone, close to upright and turned a little so it still reads as 3D, in the middle of its box, through the
// board's lens. No three.js here: the flat phone (no WebGL) reads it too.

/** The art box on a phone in the scene's px (home-phone.css #hero-art draws it in these proportions). */
export const PHONE_BOX = [500, 660] as const;
/** The room (px) around the box the canvas keeps for the phone's bob. */
export const PHONE_ROOM = 16;
/** The phone's pose (degrees): a few degrees of roll, a little turn and lean. */
export const PHONE_POSE = { roll: -4, yaw: -12, pitch: 3 } as const;
/**
 * The screen's corners (TL, TR, BR, BL) in the box's px with the phone at rest: the 3D scene's screenQuad() in this shot,
 * where the flat phone lays the conversation over the still (phone/hero-phone-shot.webp, the scene's own frame at rest).
 */
export const PHONE_QUAD: readonly [number, number][] = [
  [144.1, 50.77],
  [392.06, 59.78],
  [357.38, 613.15],
  [114.32, 588.09],
];
