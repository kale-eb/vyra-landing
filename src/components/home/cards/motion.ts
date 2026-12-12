export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

/**
 * Step response of a damped spring (w rad/s, z damping ratio) ms after it starts. Closed form, so a card drawn from one
 * clock shows the same frame at a given moment however it got there.
 */
export function spring(ms: number, w = 15, z = 0.62): number {
  const t = ms / 1000;
  if (t <= 0) return 0;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
}

/** Cubic ease in and out. */
export const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
