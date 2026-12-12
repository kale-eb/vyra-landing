import { KEYS_ON_ART, KEYS_PIVOT } from "./media";

// The phone layout's hero keychain (HeroKeys) on its way to the phone (Caleb, 2026-12-12: "title text and charms on the
// first page, scroll -> and then the phone sim"). At the top of the page it hangs under the headline, idling on a spring
// that the scroll sets swinging. As the page scrolls it keeps its place in the window (the top of its strap stays put),
// shrinks to its size on the phone and moves over to the phone's eyelet while the phone comes up the window to it. Where
// they meet it is the still's keychain exactly, and from there it goes along with the phone. Its swing calms on the way, so
// it arrives hanging at rest, as the 3D keychain that takes over from it starts (client/HeroArt). Nothing is caught: the
// page's own scroll is read and only the keychain's transform is written.

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const K = 16, C = 2.4; // the spring (1/s², 1/s): a slow, heavy swing
const AMP = 1.8, MAX = 9; // degrees: the idle sway, the most it swings
const PUSH = 0.35, PUSH_MAX = 30; // how hard a scroll swings it (deg/s per px), and the most one scroll event adds
const START = 4.5; // degrees it swings in from when it comes alive

export type KeysLift = {
  /** Whether it hangs on the phone: the page has scrolled as far as their meeting or further. */
  attached(): boolean;
  /** Hides it, the 3D keychain drawn in its place (on), or shows it again at once (off). */
  cover(on: boolean): void;
  /** Lets it go on swinging once on the phone, where no 3D keychain takes over (no WebGL). */
  loose(on: boolean): void;
  dispose(): void;
};

export function liftKeys({ section, art, onAttach }: { section: HTMLElement; art: HTMLElement; onAttach(on: boolean): void }): KeysLift | null {
  const slot = section.querySelector<HTMLElement>(".ph-keys-at");
  const move = slot?.querySelector<HTMLElement>(".ph-keys-move");
  if (!slot || !move) return null;
  const el = move;
  // the strap's travel (page px) from its place on the first screen to the phone's eyelet, and its scale there
  let dx = 0, dy = 1, k1 = 1;
  function measure() {
    const s = slot!.getBoundingClientRect(), a = art.getBoundingClientRect();
    if (!s.width || !a.width) return;
    const hw = KEYS_ON_ART[2] * a.width, hh = KEYS_ON_ART[3] * a.height;
    dx = a.left + KEYS_ON_ART[0] * a.width + KEYS_PIVOT[0] * hw - (s.left + KEYS_PIVOT[0] * s.width);
    dy = Math.max(1, a.top + KEYS_ON_ART[1] * a.height + KEYS_PIVOT[1] * hh - (s.top + KEYS_PIVOT[1] * s.height));
    k1 = hw / s.width;
  }

  let a = START, v = 0, t = 0, raf = 0, last = 0, lastY = scrollY, seen = true, covered = false, free = false, on = false;
  const ph = Math.random() * 6;
  const share = () => clamp(scrollY / dy, 0, 1);
  // how much of its swing it keeps: all of it under the headline, none once it reaches the phone (unless let loose there)
  const keep = (p: number) => (free && p >= 1 ? 1 : 1 - smooth(clamp((p - 0.7) / 0.3, 0, 1)));

  function apply(dt: number) {
    const p = share(), e = smooth(p), g = keep(p);
    if (dt > 0) {
      t += dt;
      v += (-K * (a - AMP * g * Math.sin(t * 1.1 + ph)) - C * v) * dt;
      a = clamp(a + v * dt, -MAX, MAX);
    }
    if (g === 0 && Math.abs(a) < 0.05 && Math.abs(v) < 0.1) a = v = 0;
    el.style.transform = `translate3d(${(dx * e).toFixed(2)}px, ${(dy * p).toFixed(2)}px, 0) scale(${(1 + (k1 - 1) * e).toFixed(4)}) rotate(${a.toFixed(2)}deg)`;
    const now = p >= 0.9995;
    if (now !== on) {
      on = now;
      onAttach(on);
    }
  }
  function loop(now: number) {
    raf = 0;
    if (!seen || document.hidden) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    apply(dt);
    if (!covered) raf = requestAnimationFrame(loop);
  }
  function kick() {
    if (raf || !seen || covered) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
  const onScroll = () => {
    const d = scrollY - lastY;
    lastY = scrollY;
    v += clamp(-d * PUSH, -PUSH_MAX, PUSH_MAX) * keep(share());
    if (covered) apply(0);
    else kick();
  };
  const onResize = () => {
    measure();
    apply(0);
  };
  measure();
  apply(0);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });
  document.addEventListener("visibilitychange", kick);
  const ro = new ResizeObserver(onResize);
  ro.observe(section);
  const io = new IntersectionObserver((es) => {
    seen = es[es.length - 1].isIntersecting;
    kick();
  });
  io.observe(section);
  kick();

  return {
    attached: () => on,
    cover(c) {
      if (c === covered) return;
      covered = c;
      el.style.transition = c ? "opacity .25s ease-out" : "none";
      el.style.opacity = c ? "0" : "";
      if (!c) kick();
    },
    loose(l) {
      free = l;
      kick();
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", kick);
      ro.disconnect();
      io.disconnect();
      el.style.transform = el.style.transition = el.style.opacity = "";
    },
  };
}
