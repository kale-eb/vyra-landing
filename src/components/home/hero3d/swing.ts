// The keychain picture as a damped pendulum about its eyelet, for a page without the 3D hero: it is shoved once as it
// comes alive, the air keeps it moving a little, a passing pointer pushes it and a click is a good shove. In the phone layout
// (scroll) the page's scroll shoves it too, as the 3D keychain swings when the page moves its phone (hero.ts TIP).
import { listeners } from "./events";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const W = (2 * Math.PI) / 1.5, ZT = 0.075, LIM = 13; // 1.5 s a swing, lightly damped, at most 13 degrees
const ART_W = 618; // the art box's width in the px of its data-keys (the phone layout draws the box at its own width)
const EYE = [422.5, 72.2]; // the eyelet the keychain turns about (home.css .kc-keys transform-origin), in the same px
const EDGE = 8; // how close (those px) its box may swing to the window's right edge
const SHOVE = 0.3, SHOVE_MAX = 26; // degrees/s of swing for each px the page scrolls, and the most one scroll event gives

export type SwingHandle = {
  start(): void;
  stop(): void;
  dispose(): void;
  /** Whether a client point is over the keychain (for the page's cursor). */
  over(x: number, y: number): boolean;
};

/**
 * keys: the keychain layer (its transform-origin is the eyelet); its box in the art's px comes from art's data-keys. scroll:
 * the page's scroll swings it (the phone layout, where no pointer does).
 */
export function mountSwing(art: HTMLElement, keys: HTMLElement, scroll = false): SwingHandle {
  const box = (art.dataset.keys || "0,0,0,0").split(",").map(Number);
  let th = 0, w = 0, last: number | null = null, t = 0, shown = 1e9, seen = true, px: number | null = null, pt = 0;
  let running = false, raf = 0, shove = 0, right = LIM;
  // how far it may swing right (degrees): on a window that ends close beside the board, only as far as keeps its box in it
  const corners = [[box[2], box[1]], [box[2], box[3]], [box[0], box[3]]];
  const fit = () => {
    const r = art.getBoundingClientRect(), k = ART_W / (r.width || 1);
    const edge = (document.documentElement.clientWidth - r.left) * k - EDGE;
    const reach = (deg: number) => {
      const t = (-deg * Math.PI) / 180;
      return Math.max(...corners.map(([x, y]) => EYE[0] + (x - EYE[0]) * Math.cos(t) - (y - EYE[1]) * Math.sin(t)));
    };
    right = 0;
    while (right < LIM && reach(right + 0.25) <= edge) right += 0.25;
  };
  const local = (x: number, y: number) => {
    const r = art.getBoundingClientRect(), k = ART_W / (r.width || 1);
    return { x: (x - r.left) * k, y: (y - r.top) * k };
  };
  const inside = (p: { x: number; y: number }, m: number) => p.x > box[0] - m && p.x < box[2] + m && p.y > box[1] - m && p.y < box[3] + m;
  const { on, off } = listeners();
  on(
    window,
    "pointermove",
    (e) => {
      if (!running || !seen) return;
      const p = local(e.clientX, e.clientY), now = performance.now();
      if (px !== null && inside(p, 24)) {
        const ms = Math.max(8, now - pt), vx = ((p.x - px) / ms) * 1000;
        if (Math.abs(vx) < 8000) w += clamp(-vx * 0.011, -42, 42);
      }
      px = p.x;
      pt = now;
    },
    { passive: true },
  );
  const click = (e: MouseEvent) => {
    if (!running) return;
    const p = local(e.clientX, e.clientY);
    if (inside(p, 0)) w += (p.x < (box[0] + box[2]) / 2 ? -1 : 1) * 70;
  };
  art.addEventListener("click", click);
  on(window, "resize", fit, { passive: true });
  let sy = window.scrollY;
  if (scroll)
    on(
      window,
      "scroll",
      () => {
        const dy = window.scrollY - sy;
        sy = window.scrollY;
        if (running && seen) w += clamp(dy * SHOVE, -SHOVE_MAX, SHOVE_MAX);
      },
      { passive: true },
    );
  const io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting));
  io.observe(art);
  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = last == null ? 1 / 60 : clamp((now - last) / 1000, 0, 1 / 20);
    last = now;
    if (!seen) return;
    t += dt;
    const air = 5 * Math.sin(t * 1.3) + 3.5 * Math.sin(t * 2.9 + 1.7);
    for (let k = 0; k < 2; k++) {
      const h = dt / 2;
      w += (-W * W * th - 2 * ZT * W * w + air) * h;
      th += w * h;
    }
    th = clamp(th, -right, LIM);
    if (Math.abs(th - shown) > 0.004) {
      shown = th;
      keys.style.transform = `rotate(${th.toFixed(3)}deg)`;
    }
  };
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    clearTimeout(shove);
    th = w = t = 0;
    last = px = null;
    shown = 1e9;
    keys.style.transform = "";
  }
  return {
    start() {
      if (running) return;
      running = true;
      fit();
      shove = window.setTimeout(() => (w -= 30), 560);
      raf = requestAnimationFrame(tick);
    },
    stop,
    dispose() {
      stop();
      off();
      art.removeEventListener("click", click);
      io.disconnect();
    },
    over: (x, y) => running && seen && inside(local(x, y), 0),
  };
}
