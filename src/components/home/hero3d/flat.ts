// The still phone's screen for a page without WebGL (or when the 3D hero does not load): the same conversation as the 3D
// phone's (talk.ts over screen.ts, no three.js) on a canvas put in perspective onto the still's screen with matrix3d, under
// the keychain picture. In the phone layout (phone: true) nothing is caught and the page's scroll plays it (talk.scrub); with
// keys (the phone layout's hero with the keychain, Dec 12) it is the board's still at the window's width and the conversation
// scrolls by itself in a thumb's flicks (talk.sweep).
import { makeScreen, screenDir, type Screen } from "./screen";
import { makeTalk, pinShare, STILL_BANDS } from "./talk";
import { listeners } from "./events";
import { PHONE_BOX, PHONE_QUAD } from "./shot";

type Point = [number, number];
// The screen's corners in the art box's px (TL, TR, BR, BL): the 3D phone's at rest in the stills' pose (its screenQuad()
// in section px, less the art box's place there). Both looks share them; the voxel art box only sits further right. The
// phone layout's phone has its own shot (shot.ts PHONE_QUAD, in its box's px).
const QUAD: readonly Point[] = [
  [165.46, 15.43],
  [397.5, 81.41],
  [235.39, 612.45],
  [13.96, 528.61],
];
const RADIUS = 73; // the display's corner, in screen points
const ART_W = 618; // the art box's width in the px QUAD is in (the phone layout draws the box at its own width)
const FADE = 0.35;

export type FlatHandle = {
  /** Fades the live screen in over the still's and plays the conversation on from the still's bands. */
  show(): void;
  /** Stops it and leaves the still's own screen. */
  hide(): void;
  dispose(): void;
  /** Whether a client point is over the screen, and whether the screen is being dragged (for the page's cursor). */
  over(x: number, y: number): boolean;
  dragging(): boolean;
};

export async function mountFlat({
  art,
  base,
  signal,
  phone = false,
  keys = false,
}: {
  art: HTMLElement;
  base: string;
  signal?: AbortSignal;
  phone?: boolean;
  keys?: boolean;
}): Promise<FlatHandle | null> {
  const lone = phone && !keys;
  const still = art.querySelector(".kc-phone");
  if (!still) return null;
  let screen: Screen;
  try {
    screen = await makeScreen(base + screenDir(), base + "video/", signal, phone);
  } catch (e) {
    if (!signal?.aborted) console.warn("hero flat phone: did not load", e);
    return null;
  }
  if (signal?.aborted) {
    screen.dispose();
    return null;
  }
  const { width: SW, height: SH } = screen.meta, cv = screen.canvas;
  cv.className = "hero-flat-screen";
  cv.setAttribute("aria-hidden", "true");
  const quad = lone ? PHONE_QUAD : QUAD, boxW = lone ? PHONE_BOX[0] : ART_W;
  const toQuad = matrix3d(quad, SW, SH);
  // the art box at its own width (the phone layout's) scales the quad with it
  const fit = () => (cv.style.transform = `scale(${(art.offsetWidth || boxW) / boxW}) ${toQuad}`);
  cv.style.cssText = `position:absolute;left:0;top:0;width:${SW}px;height:${SH}px;max-width:none;transform-origin:0 0;border-radius:${RADIUS}px;pointer-events:none;opacity:0;visibility:hidden;display:none`;
  fit();
  still.after(cv);

  const talk = makeTalk(screen, () => {
    if (!shown) return null;
    const r = art.getBoundingClientRect(), z = r.width / boxW;
    return quad.map(([x, y]) => [r.left + x * z, r.top + y * z] as Point);
  });
  if (keys) talk.sweep(true);
  let shown = false, seen = true, raf = 0, last = 0;
  const { on, off } = listeners();
  if (!phone) talk.attach(on, { enabled: () => shown && seen });
  on(window, "resize", fit, { passive: true });
  const io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting), { threshold: 0 });
  io.observe(art);
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, Math.max(0.001, (now - (last || now)) / 1000));
    last = now;
    if (!seen || document.hidden) {
      last = 0;
      screen.hold();
      return;
    }
    if (lone) talk.scrub(pinShare(art));
    talk.step(dt, true);
  };

  function hide() {
    shown = false;
    cancelAnimationFrame(raf);
    last = 0;
    cv.style.transition = "";
    cv.style.opacity = "0";
    cv.style.visibility = "hidden";
    cv.style.display = "none";
    talk.reset(STILL_BANDS);
  }
  return {
    show() {
      if (shown) return;
      shown = true;
      talk.reset(STILL_BANDS);
      talk.step(0, true);
      cv.style.display = "block";
      cv.style.visibility = "visible";
      cv.getBoundingClientRect();
      cv.style.transition = `opacity ${FADE}s ease-in-out`;
      requestAnimationFrame(() => {
        if (shown) cv.style.opacity = "1";
      });
      raf = requestAnimationFrame(loop);
    },
    hide,
    dispose() {
      hide();
      off();
      io.disconnect();
      cv.remove();
      screen.dispose();
    },
    over: (x, y) => shown && seen && talk.over(x, y),
    dragging: talk.dragging,
  };
}

/** The CSS transform that puts a w x h box's corners on four points (TL, TR, BR, BL): the square-to-quad projection. */
function matrix3d(p: readonly Point[], w: number, h: number) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / den, k = (dx1 * dy3 - dx3 * dy1) / den;
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
  return "matrix3d(" + m.map((v) => +v.toFixed(8)).join(",") + ")";
}
