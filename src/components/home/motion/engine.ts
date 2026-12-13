import { homeMedia } from "@/lib/home-media";
import { TURN } from "./data";

// The final's motion engine (the lab's live.js, c7398ed3): everything that moves like an object is a Body on damped springs
// (with gravity, a bounce and a squash when it lands), not a canned curve; words and cards rise on the spring curves home.css
// writes as CSS linear() easings. Sizes are board px; the board is drawn at --vh-zoom. One frame loop drives every body and
// sleeps when nothing moves. Everything it adds to the page is undone by dispose().
// With phone (the phone layout, below 1000 px) the same motion plays on the phone's page (Sulan, 2026-12-13: "a lot of
// animations that are missing that we do have on the web page ... can you please add them back in?"): the root gets .m-ph,
// which turns on the phone's copy of the states (home-phone.css); the phone's lines run on inside their block, so a block of
// words rises or comes out of its mask as one; rises travel a little less; and a tap turns a charm where a hover does on the
// board (a tap is also the click that makes it do its thing).

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const wait = (ms: number) => new Promise<void>((res) => setTimeout(res, ms));
export const done = (a?: Animation | null) => (a ? a.finished.then(() => undefined, () => undefined) : Promise.resolve());

const KEYS = ["x", "y", "r", "s", "sx", "sy"] as const;
type Key = (typeof KEYS)[number];
type Vec = Record<Key, number>;

export type BodyOptions = {
  k?: number;
  c?: number;
  ks?: number;
  cs?: number;
  idle?: number;
  lean?: number;
  drift?: number;
  depth?: number;
  turn?: boolean;
};

type Fall = { g: number; e: number; sq: number; min: number; landed: boolean; onLand?: (v: number) => void; onRest?: () => void };

export type CharmKind = "bubble" | "bulb" | "scissors" | "plane" | "heart" | "tile";
const KINDS: CharmKind[] = ["bubble", "bulb", "scissors", "plane", "heart", "tile"];

/** The usual free-hanging charm: floats a little, leans to the pointer, lags a fast scroll, sits a touch nearer. */
export const FREE: BodyOptions = { idle: 2.6, lean: 9, drift: 0.035, depth: 0.025 };

export const CURVES = typeof CSS !== "undefined" && CSS.supports("transition-timing-function", "linear(0, 1)");
const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
export const easing = (name: "text" | "card" | "line", fallback: string) => (CURVES ? cssVar(`--ease-${name}`) || fallback : fallback);
export const duration = (name: "text" | "card" | "line", fallback: number) =>
  CURVES ? parseFloat(cssVar(`--dur-${name}`)) * 1000 || fallback : fallback;

export type Engine = ReturnType<typeof createEngine>;

export function createEngine(o: { phone?: boolean } = {}) {
  const D = document;
  const R = D.documentElement;
  const PH = !!o.phone;
  // how far things rise on the phone's page, against the board's distances
  const YS = PH ? 0.6 : 1;
  if (PH) R.classList.add("m-ph");
  const cleanups: (() => void)[] = [];
  const timers = new Set<number>();
  let alive = true;
  let Z = 1;
  const readZoom = () => {
    Z = parseFloat(cssVar("--vh-zoom")) || 1;
  };
  readZoom();

  const on = <K extends keyof WindowEventMap>(
    target: Window | Document | HTMLElement,
    type: K | string,
    fn: (e: never) => void,
    opts?: AddEventListenerOptions,
  ) => {
    target.addEventListener(type, fn as EventListener, opts);
    cleanups.push(() => target.removeEventListener(type, fn as EventListener, opts));
  };
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (alive) fn();
    }, ms);
    timers.add(id);
  };
  const pause = (ms: number) => new Promise<void>((res) => later(res, ms));

  // ------------------------------------------------------------------ once an element is on screen
  const observers = new Map<string, IntersectionObserver>();
  const waiting = new WeakMap<Element, Map<string, (() => void)[]>>();
  /** Runs fn once el is on screen (at: how much of it). An element already in view when the motion starts keeps its rest pose. */
  function when(el: Element | null | undefined, fn: () => void, at = 0.2, margin = "0px 0px -8% 0px") {
    if (!el) return;
    const key = `${at}|${margin}`;
    let o = observers.get(key);
    if (!o) {
      o = new IntersectionObserver(
        (es) => {
          for (const e of es) {
            if (!e.isIntersecting) continue;
            o!.unobserve(e.target);
            const fns = waiting.get(e.target)?.get(key);
            if (fns) {
              waiting.get(e.target)!.delete(key);
              fns.forEach((f) => f());
            }
          }
        },
        { threshold: at, rootMargin: margin },
      );
      observers.set(key, o);
    }
    let m = waiting.get(el);
    if (!m) waiting.set(el, (m = new Map()));
    const list = m.get(key) ?? [];
    list.push(fn);
    m.set(key, list);
    o.observe(el);
  }
  /** Whether el is (partly) on screen right now: what was already seen when the motion started stays as it is. */
  const inView = (el: Element | null | undefined) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight && r.width > 0;
  };

  // ------------------------------------------------------------------ rises, fades and masked lines
  type RiseOptions = { step?: number; delay?: number; fade?: boolean; card?: boolean; y?: number; fd?: number };
  /** Things that rise (or fade) into place; returns what starts them. */
  function rise(els: (Element | null | undefined)[], o: RiseOptions = {}) {
    const step = o.step ?? 0.08;
    const d0 = o.delay ?? 0;
    const list = els.filter((e): e is HTMLElement => e instanceof HTMLElement && !inView(e));
    list.forEach((el, i) => {
      el.classList.add(o.fade ? "m-fd" : "m-rv");
      if (o.card) el.classList.add("m-card");
      el.style.setProperty("--d", `${(d0 + i * step).toFixed(3)}s`);
      if (!o.fade) el.style.setProperty("--y", `${((o.y ?? 28) * YS).toFixed(1)}px`);
      if (o.fd) el.style.setProperty("--fd", `${o.fd}s`);
    });
    return () => list.forEach((el) => el.classList.add("m-in"));
  }
  /** A heading comes up out of a mask, line by line (the mask is let go once it is in, so nothing stays cut). */
  function lift(lines: (Element | null | undefined)[], o: { step?: number; delay?: number } = {}) {
    const step = o.step ?? 0.085;
    const d0 = o.delay ?? 0;
    const list = lines.filter((e): e is HTMLElement => e instanceof HTMLElement && !inView(e));
    list.forEach((ln, i) => {
      if (!ln.querySelector(":scope > .m-ln")) {
        const s = D.createElement("span");
        s.className = "m-ln";
        while (ln.firstChild) s.appendChild(ln.firstChild);
        ln.appendChild(s);
      }
      ln.classList.add("m-lr");
      ln.style.setProperty("--d", `${(d0 + i * step).toFixed(3)}s`);
    });
    const total = (d0 + list.length * step) * 1000 + duration("line", 900) + 80;
    return () => {
      list.forEach((ln) => ln.classList.add("m-in"));
      later(() => list.forEach((ln) => ln.classList.add("m-done")), total);
    };
  }
  /** The lines of a block of words (Lines sets each line as its own .ln; on the phone's page they run on, so the block). */
  const linesOf = (el: Element | null | undefined): HTMLElement[] => {
    if (!el) return [];
    if (PH) return [el as HTMLElement];
    const kids = Array.from(el.querySelectorAll<HTMLElement>(":scope > .ln"));
    return kids.length ? kids : [el as HTMLElement];
  };

  // ------------------------------------------------------------------ bodies: springs + gravity
  const AWAKE = new Set<Body>();
  const SEEN = new Set<Body>();
  let looping = false;
  let raf = 0;
  let tPrev = 0;
  let sPrev = scrollY;
  let sVel = 0;
  const seer = new IntersectionObserver(
    (es) => {
      for (const e of es) {
        const b = bodies.get(e.target);
        if (!b) continue;
        b.seen = e.isIntersecting;
        if (b.seen) {
          SEEN.add(b);
          b.wake();
        } else SEEN.delete(b);
      }
    },
    { rootMargin: "160px 0px 160px 0px" },
  );
  const bodies = new WeakMap<Element, Body>();

  class Body {
    el: HTMLElement;
    p: Vec = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1 };
    v: Vec = { x: 0, y: 0, r: 0, s: 0, sx: 0, sy: 0 };
    t: Vec = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1 };
    k: number;
    c: number;
    ks: number;
    cs: number;
    idle: number;
    lean: number;
    drift: number;
    depth: number;
    turn: boolean;
    ph = Math.random() * 6.283;
    per = 3.2 + Math.random() * 1.8;
    falling: Fall | null = null;
    seen = false;
    shown = "";
    cy = 0;
    img: HTMLImageElement | null = null;
    kind: CharmKind | "" = "";
    constructor(el: HTMLElement, o: BodyOptions = {}) {
      this.el = el;
      this.k = o.k ?? 190;
      this.c = o.c ?? 17;
      this.ks = o.ks ?? 300;
      this.cs = o.cs ?? 14;
      this.idle = o.idle ?? 0;
      this.lean = o.lean ?? 0;
      this.drift = o.drift ?? 0;
      this.depth = o.depth ?? 0;
      this.turn = o.turn !== false;
      bodies.set(el, this);
      if (this.idle || this.depth || this.drift || this.lean) seer.observe(el);
      this.measure();
    }
    measure() {
      const r = this.el.getBoundingClientRect();
      this.cy = r.top + scrollY + r.height / 2 - this.p.y * Z;
    }
    wake() {
      AWAKE.add(this);
      if (!looping && alive) {
        looping = true;
        tPrev = performance.now();
        sPrev = scrollY;
        sVel = 0;
        raf = requestAnimationFrame(loop);
      }
      return this;
    }
    kick(k: Key, dv: number) {
      this.v[k] += dv;
      return this.wake();
    }
    aim(k: Key, x: number) {
      this.t[k] = x;
      return this.wake();
    }
    step(h: number) {
      const { p, v, t } = this;
      const f = this.falling;
      for (const k of KEYS) {
        if (k === "y" && f) continue;
        const sq = k === "s" || k === "sx" || k === "sy";
        const K = sq ? this.ks : this.k;
        const C = sq ? this.cs : this.c;
        v[k] += (-K * (p[k] - t[k]) - C * v[k]) * h;
        p[k] += v[k] * h;
      }
      if (!this.turn) {
        p.r = 0;
        v.r = 0;
      }
      if (f) {
        v.y += f.g * h;
        p.y += v.y * h;
        if (p.y >= t.y && v.y > 0) {
          p.y = t.y;
          const hit = v.y;
          if (!f.landed) {
            f.landed = true;
            f.onLand?.(hit);
          }
          if (hit > f.min) {
            v.y = -hit * f.e;
            v.sx += hit * f.sq;
            v.sy -= hit * f.sq;
          } else {
            v.y = 0;
            this.falling = null;
            f.onRest?.();
          }
        }
      }
    }
    still() {
      if (this.falling || (this.seen && (this.idle || this.depth))) return false;
      for (const k of KEYS) if (Math.abs(this.p[k] - this.t[k]) > 0.02 || Math.abs(this.v[k]) > 0.05) return false;
      return true;
    }
    paint(now: number) {
      const p = this.p;
      const { x } = p;
      let { y, r } = p;
      if (this.seen && this.idle) {
        const a = ((now / 1000) * 6.283) / this.per + this.ph;
        y += Math.sin(a) * this.idle;
        if (this.turn) r += Math.sin(a * 0.5 + 1.3) * this.idle * 0.4;
      }
      if (this.seen && this.depth) y += clamp((this.cy - scrollY - innerHeight / 2) / Z, -900, 900) * this.depth;
      if (!this.turn) r = 0;
      const sx = p.s * p.sx;
      const sy = p.s * p.sy;
      let tf = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
      if (Math.abs(r) > 0.005) tf += ` rotate(${r.toFixed(2)}deg)`;
      if (Math.abs(sx - 1) > 0.0005 || Math.abs(sy - 1) > 0.0005) tf += ` scale(${sx.toFixed(4)},${sy.toFixed(4)})`;
      if (tf !== this.shown) {
        this.el.style.transform = tf;
        this.shown = tf;
      }
    }
  }

  function loop(now: number) {
    if (!alive) return;
    const dt = clamp((now - tPrev) / 1000, 0, 0.05);
    tPrev = now;
    const sy = scrollY;
    const raw = dt > 0 ? (sy - sPrev) / dt : 0;
    sPrev = sy;
    const before = sVel;
    sVel += (clamp(raw, -9000, 9000) - sVel) * Math.min(1, dt * 14);
    const dv = sVel - before;
    const n = Math.max(1, Math.ceil(dt * 240));
    const h = dt / n;
    for (const b of AWAKE) {
      if (b.drift && b.seen && !b.falling) b.v.y += clamp(dv * b.drift, -500, 500);
      for (let i = 0; i < n; i++) b.step(h);
      b.paint(now);
      if (b.still()) AWAKE.delete(b);
    }
    if (AWAKE.size) raf = requestAnimationFrame(loop);
    else looping = false;
  }
  on(window, "scroll", () => {
    for (const b of SEEN) if (b.drift || b.depth) b.wake();
  }, { passive: true });
  on(window, "resize", () => {
    readZoom();
    for (const b of SEEN) b.measure();
  });
  // a near pointer: charms lean toward it a little (and turn a touch the way they lean)
  on(window, "pointermove", (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    for (const b of SEEN) {
      if (!b.lean || b.falling) continue;
      const r = b.el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      const reach = Math.max(r.width, r.height) * 0.9 + 150 * Z;
      const f = d < reach ? Math.pow(1 - d / reach, 1.6) : 0;
      const nx = d ? dx / d : 0;
      const ny = d ? dy / d : 0;
      const tx = nx * b.lean * f;
      const ty = ny * b.lean * f;
      if (Math.abs(tx - b.t.x) + Math.abs(ty - b.t.y) < 0.05) continue;
      b.t.x = tx;
      b.t.y = ty;
      if (b.turn) b.t.r = nx * b.lean * 0.7 * f;
      b.wake();
    }
  }, { passive: true });

  // ------------------------------------------------------------------ charms
  /** A charm (its .charm-pic box, which holds only the picture) as a body; a click makes it do its thing. */
  function charm(img: HTMLImageElement, o: BodyOptions = {}) {
    const h = img.parentElement as HTMLElement;
    const known = bodies.get(h);
    if (known) return known;
    if (getComputedStyle(h).position === "static") h.style.position = "relative";
    h.style.transformOrigin = `${(img.offsetLeft + img.offsetWidth / 2).toFixed(1)}px ${(img.offsetTop + img.offsetHeight * 0.78).toFixed(1)}px`;
    const b = new Body(h, { k: 200, c: 16, ks: 300, cs: 13, ...o });
    b.img = img;
    const kind = img.dataset.charm as CharmKind | undefined;
    b.kind = kind && KINDS.includes(kind) ? kind : "";
    h.classList.add("can-act");
    on(h, "click", () => act(b));
    return b;
  }

  /** A charm arrives: from a little below, small, and overshoots into place (with a little turn it shakes off). */
  function popIn(b: Body, delay = 0, from = 28) {
    b.el.classList.add("m-wait");
    return new Promise<void>((res) =>
      later(() => {
        b.el.classList.remove("m-wait");
        b.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: "linear" });
        b.p.y = from;
        b.v.y = -160;
        b.p.s = 0.3;
        b.v.s = 1.5;
        if (b.turn) {
          b.p.r = (Math.random() < 0.5 ? -1 : 1) * (8 + Math.random() * 6);
          b.v.r = 0;
        }
        b.wake();
        later(res, 560);
      }, delay),
    );
  }

  /** A charm falls in from h above, lands (onLand gets the speed it hit with), bounces and squashes, and comes to rest. */
  function dropIn(b: Body, delay: number, h: number, onLand?: (v: number) => void) {
    b.el.classList.add("m-wait");
    return new Promise<void>((res) =>
      later(() => {
        b.el.classList.remove("m-wait");
        b.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 110, easing: "linear" });
        b.p.y = -h;
        b.v.y = 0;
        if (b.turn) {
          b.p.r = (Math.random() - 0.5) * 14;
          b.v.r = (Math.random() - 0.5) * 60;
        }
        b.falling = { g: 4600, e: 0.3, sq: 0.0015, min: 170, landed: false, onLand, onRest: res };
        b.wake();
      }, delay),
    );
  }

  /** What each charm does when it arrives or is clicked. */
  function act(b: Body, a = 1) {
    switch (b.kind) {
      case "heart":
        b.kick("s", 3.1 * a);
        later(() => b.kick("s", 2.3 * a), 230);
        break;
      case "bubble":
        b.kick("sx", 3.4 * a);
        b.kick("sy", -3.4 * a);
        b.kick("y", -130 * a);
        break;
      case "bulb":
        flicker(b.el);
        b.kick("y", -150 * a);
        break;
      case "scissors":
        b.kick("r", -230 * a);
        b.kick("sx", -1.8 * a);
        later(() => {
          b.kick("r", 250 * a);
          b.kick("sx", -1.6 * a);
        }, 160);
        break;
      case "plane":
        b.kick("x", 430 * a);
        b.kick("y", -240 * a);
        b.kick("r", -200 * a);
        break;
      case "tile":
        shine(b);
        b.kick("s", 2 * a);
        b.kick("y", -120 * a);
        break;
      default:
        b.kick("y", -170 * a);
        b.kick("sx", 1.6 * a);
        b.kick("sy", -1.6 * a);
    }
  }

  function flicker(el: HTMLElement) {
    const glow = (k: number, a: number) =>
      `brightness(${k}) drop-shadow(0 0 ${(a * 18).toFixed(1)}px rgba(255, 214, 92, ${(a * 0.95).toFixed(2)}))`;
    el.animate(
      [
        { filter: glow(1, 0) },
        { filter: glow(1.5, 0.7), offset: 0.07 },
        { filter: glow(1, 0), offset: 0.15 },
        { filter: glow(1.62, 1), offset: 0.25 },
        { filter: glow(1.18, 0.8), offset: 0.55 },
        { filter: glow(1, 0) },
      ],
      { duration: 1600, easing: "ease-out" },
    );
  }

  function shine(b: Body) {
    const img = b.img;
    if (!img) return;
    const src = img.currentSrc || img.src;
    const m = D.createElement("div");
    const band = D.createElement("div");
    m.className = "shine";
    m.style.cssText =
      `left:${img.offsetLeft}px;top:${img.offsetTop}px;width:${img.offsetWidth}px;height:${img.offsetHeight}px;` +
      `-webkit-mask-image:url("${src}");mask-image:url("${src}")`;
    m.appendChild(band);
    b.el.appendChild(m);
    void done(
      band.animate([{ transform: "translate3d(-110%,0,0)" }, { transform: "translate3d(110%,0,0)" }], {
        duration: 820,
        delay: 60,
        easing: "cubic-bezier(.35,.4,.25,1)",
        fill: "backwards",
      }),
    ).then(() => m.remove());
  }

  // ------------------------------------------------------------------ charms: one turn (24 frames of the Blender turntable)
  const frameSets = new Map<string, Promise<(HTMLImageElement | null)[]>>();
  function frames(turn: string) {
    let f = frameSets.get(turn);
    if (!f) {
      f = Promise.all(
        Array.from(
          { length: TURN.count },
          (_, i) =>
            new Promise<HTMLImageElement | null>((res) => {
              const im = new Image();
              im.decoding = "async";
              im.onload = () => im.decode().then(() => res(im), () => res(im));
              im.onerror = () => res(null);
              im.src = homeMedia(`${TURN.frames}${turn}_${String(i).padStart(2, "0")}.webp`);
            }),
        ),
      );
      frameSets.set(turn, f);
    }
    return f;
  }

  type Turner = { spin(dur?: number): Promise<void> };
  const turners = new WeakMap<HTMLImageElement, Turner | null>();
  function turner(img: HTMLImageElement | null): Turner | null {
    if (!img) return null;
    if (turners.has(img)) return turners.get(img) ?? null;
    const name = (img.parentElement as HTMLElement | null)?.dataset.turn;
    const info = name ? TURN.charms[name] : undefined;
    turners.set(img, null);
    if (!name || !info) return null;
    const host = img.parentElement as HTMLElement;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    const cv = D.createElement("canvas");
    cv.className = "turn-cv";
    cv.setAttribute("aria-hidden", "true");
    host.appendChild(cv);
    let busy = false;
    const place = () => {
      const dw = img.offsetWidth;
      const dh = img.offsetHeight;
      const k = Math.min(dw / info.w, dh / info.h);
      const pw = info.w * k;
      const ph = info.h * k;
      const s = pw / info.box[2];
      const size = TURN.square * s;
      cv.style.left = `${(img.offsetLeft + (dw - pw) / 2 - info.box[0] * s).toFixed(2)}px`;
      cv.style.top = `${(img.offsetTop + (dh - ph) / 2 - info.box[1] * s).toFixed(2)}px`;
      cv.style.width = cv.style.height = `${size.toFixed(2)}px`;
      const px = Math.min(TURN.square, Math.round(size * Z * Math.min(2, devicePixelRatio || 1)));
      if (cv.width !== px) {
        cv.width = px;
        cv.height = px;
      }
    };
    const t: Turner = {
      spin(dur = 1150) {
        if (busy) return Promise.resolve();
        busy = true;
        return frames(name).then((fs) => {
          if (!alive || fs.some((f) => !f)) {
            busy = false;
            return;
          }
          place();
          const c2 = cv.getContext("2d");
          if (!c2) {
            busy = false;
            return;
          }
          const draw = (i: number) => {
            c2.clearRect(0, 0, cv.width, cv.height);
            c2.drawImage(fs[i % TURN.count]!, 0, 0, cv.width, cv.height);
          };
          draw(0);
          cv.style.display = "block";
          img.style.visibility = "hidden";
          return new Promise<void>((res) => {
            const t0 = performance.now();
            const tick = (now: number) => {
              const p = clamp((now - t0) / dur, 0, 1);
              const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
              draw(Math.round(e * TURN.count));
              if (p < 1 && alive) requestAnimationFrame(tick);
              else {
                img.style.visibility = "";
                cv.style.display = "";
                busy = false;
                res();
              }
            };
            requestAnimationFrame(tick);
          });
        });
      },
    };
    turners.set(img, t);
    when(img, () => void frames(name), 0, "900px 0px 900px 0px");
    return t;
  }
  const spin = (img: HTMLImageElement | null, dur?: number) => turner(img)?.spin(dur) ?? Promise.resolve();

  /** Hover a charm: it turns once (and gives a little hop as it starts). On the phone's page a tap turns it, with its act. */
  function hoverTurn(b: Body) {
    const t = turner(b.img);
    if (!b.img) return;
    if (PH) on(b.el, "click", () => void t?.spin());
    else
      on(b.img, "pointerenter", () => {
        void t?.spin();
        b.kick("y", -95);
      });
  }

  /** A card (or anything level) takes a hit: straight down and back on a spring, added on top of what it is doing. */
  function bump(el: HTMLElement, v = 240) {
    const N = 36;
    const dur = 0.85;
    const frames: Keyframe[] = [];
    let x = 0;
    let u = clamp(v, 60, 420) * 0.7;
    const dt = dur / N / 6;
    for (let i = 0; i <= N; i++) {
      frames.push({ transform: `translate3d(0,${(i === N ? 0 : x).toFixed(2)}px,0)`, offset: i / N });
      for (let j = 0; j < 6; j++) {
        u += (-260 * x - 13 * u) * dt;
        x += u * dt;
      }
    }
    return el.animate(frames, { duration: dur * 1000, composite: "add" });
  }

  function dispose() {
    alive = false;
    cancelAnimationFrame(raf);
    looping = false;
    AWAKE.clear();
    SEEN.clear();
    seer.disconnect();
    observers.forEach((o) => o.disconnect());
    observers.clear();
    timers.forEach((id) => clearTimeout(id));
    timers.clear();
    cleanups.splice(0).forEach((f) => f());
    R.classList.remove("grabbing");
    // the phone's states let go: nothing that was still waiting to come in stays hidden
    if (PH) R.classList.remove("m-ph");
  }

  return {
    Body,
    /** Whether this is the phone layout's motion. */
    phone: PH,
    zoom: () => Z,
    on,
    later,
    pause,
    when,
    inView,
    rise,
    lift,
    linesOf,
    charm,
    popIn,
    dropIn,
    act,
    spin,
    turner,
    hoverTurn,
    bump,
    dispose,
  };
}
