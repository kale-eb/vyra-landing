import { homeMedia } from "@/lib/home-media";
import { APPS, type AppCharm, type Box } from "./data";
import { clamp, type Engine } from "./engine";

// The dark turn's chain, live (the lab's apps.js). The still is one picture; here it is the same picture in layers rendered
// from the same Blender scene: the chain with its jump rings, every app charm alone on its own ring, and the bits of ring that
// pass in front of a charm. At rest the layers lie exactly where the still has them. Each charm hangs on its ring as a
// pendulum with a little air moving it; a passing pointer carries it along, a grab swings it, a click turns it once (24 frames
// of its own turntable); neighbours knock instead of passing through each other. The chain drops in and bounces to rest, and a
// fast scroll makes it lag and the charms sway. Only charms swing and turn; nothing else here tilts.

const TAU = Math.PI * 2;
const DROP = 110;
const PADT = 120;
const PADB = 120;
const SLOPE = 0.2;
const SCROLL = 6;
const LREF = 64;
const TURN_MS = 1150;
const KNOCK = 9000;
const KNOCK_C = 90;

type Hull = {
  n: number;
  v: Float64Array;
  ax: Float64Array;
  P: Float64Array;
  AX: Float64Array;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  cx: number;
  cy: number;
  jx: number;
  jy: number;
};

type Unit = {
  c: AppCharm;
  el: HTMLDivElement;
  im: HTMLImageElement;
  cv: HTMLCanvasElement;
  extras: HTMLImageElement[];
  px: number;
  py: number;
  cx: number;
  cy: number;
  len: number;
  img: Box;
  box: Box;
  w0: number;
  z: number;
  th: number;
  w: number;
  hy: number;
  hv: number;
  slope: number;
  rho: number;
  amp: number;
  ph1: number;
  ph2: number;
  grab: { a0: number; th: number; x0: number; y0: number; moved: boolean; p: Pt } | null;
  busy: boolean;
  shown: string;
  alpha: { w: number; h: number; al: Uint8Array } | null;
  fr: Promise<(HTMLImageElement | null)[]> | null;
  hull: Hull | null;
  f: number;
};

type Pt = { x: number; y: number };

/** Hangs the chain in #apps over its still (img.apps-chain). The still stays for screen readers and as the fallback. */
export function mountApps(m: Engine, apps: HTMLElement) {
  const still = apps.querySelector<HTMLImageElement>(":scope > img.apps-chain");
  if (!still || m.inView(still)) return;
  const D = document;
  const R = D.documentElement;
  const N = APPS.frames;
  const [NW, NH] = APPS.still;
  const W0 = still.offsetWidth;
  const H0 = still.offsetHeight;
  const sc = Math.max(W0 / NW, H0 / NH);
  const ox = (W0 - NW * sc) / 2;
  const oy = (H0 - NH * sc) / 2;
  const X = (v: number) => ox + v * sc;
  const Y = (v: number) => oy + v * sc + PADT;
  let swapped = false;
  // The still comes at 2x and at 4x of the board (lib/home-media). The layers are taken at the size the screen took the still
  // at (apps/candy/ or apps/candy-x4/, the same cuts at twice the pixels), so they still lie on it pixel for pixel: the still
  // loads now rather than near the section, and the layers once it has picked. Every position here stays in the 2x still's
  // px; K turns one into the 4x pictures' own.
  let K = 1;
  still.loading = "eager";
  const picked = (
    still.currentSrc
      ? Promise.resolve()
      : new Promise<void>((done) => {
          still.addEventListener("load", () => done(), { once: true });
          still.addEventListener("error", () => done(), { once: true });
        })
  ).then(() => {
    K = /-w5760\.webp$/.test(still.currentSrc) ? 2 : 1;
  });
  const file = (src: string) => homeMedia(K === 2 ? src.replace(/^apps\/candy\//, "apps/candy-x4/") : src);

  if (getComputedStyle(apps).position === "static") apps.style.position = "relative";
  const stage = D.createElement("div");
  stage.className = "apps-stage";
  stage.setAttribute("aria-hidden", "true");
  stage.style.cssText = `position:absolute;width:${W0}px;height:${H0 + PADT + PADB}px;pointer-events:none;opacity:0`;
  apps.insertBefore(stage, apps.firstChild);
  const place = () => {
    stage.style.left = `${still.offsetLeft}px`;
    stage.style.top = `${still.offsetTop - PADT}px`;
  };
  place();
  m.on(window, "resize", place);
  void D.fonts?.ready.then(place);

  // the layers are drawn the normal way (decoding="sync"), so a picture in its first frame matches the still it stands in for
  const pic = (src: string, x: number, y: number, w: number, h: number) => {
    const im = new Image();
    im.decoding = "sync";
    im.alt = "";
    im.draggable = false;
    im.crossOrigin = "anonymous";
    void picked.then(() => {
      im.src = file(src);
    });
    im.style.cssText = `position:absolute;left:${x.toFixed(3)}px;top:${y.toFixed(3)}px;width:${w.toFixed(3)}px;height:${h.toFixed(3)}px;max-width:none`;
    return im;
  };
  const at = (b: Box): [number, number, number, number] => [X(b[0]), Y(b[1]), X(b[2]) - X(b[0]), Y(b[3]) - Y(b[1])];
  const chain = pic(APPS.chain.src, ...at(APPS.chain.box));
  stage.appendChild(chain);

  const units: Unit[] = APPS.charms.map((c) => {
    const img = c.img ?? c.box;
    const parts: Box[] = [img, ...(c.drops ? [c.drops.box] : []), ...(c.dfront ? [c.dfront.box] : [])];
    const ub: Box = [
      Math.min(...parts.map((b) => b[0])),
      Math.min(...parts.map((b) => b[1])),
      Math.max(...parts.map((b) => b[2])),
      Math.max(...parts.map((b) => b[3])),
    ];
    const el = D.createElement("div");
    el.className = "apps-charm";
    const U = at(ub);
    const local = (b: Box): [number, number, number, number] => {
      const q = at(b);
      return [q[0] - U[0], q[1] - U[1], q[2], q[3]];
    };
    el.style.cssText =
      `position:absolute;left:${U[0]}px;top:${U[1]}px;width:${U[2]}px;height:${U[3]}px;` +
      `transform-origin:${X(c.pivot[0]) - U[0]}px ${Y(c.pivot[1]) - U[1]}px`;
    const extras: HTMLImageElement[] = [];
    if (c.drops) el.appendChild((extras[extras.length] = pic(c.drops.src, ...local(c.drops.box))));
    const im = pic(`${c.src}00.webp`, ...local(img));
    el.appendChild(im);
    const q = local(c.box);
    const cv = D.createElement("canvas");
    cv.style.cssText = `position:absolute;left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px;display:none`;
    el.appendChild(cv);
    if (c.dfront) el.appendChild((extras[extras.length] = pic(c.dfront.src, ...local(c.dfront.box))));
    stage.appendChild(el);
    const px = X(c.pivot[0]);
    const py = Y(c.pivot[1]);
    const cx = X((c.rest[0] + c.rest[2]) / 2);
    const cy = Y((c.rest[1] + c.rest[3]) / 2);
    const len = Math.max(24, Math.hypot(cx - px, cy - py));
    const f0 = clamp(1.12 * Math.sqrt(70 / len), 0.82, 1.32) * (0.96 + Math.random() * 0.08);
    return {
      c, el, im, cv, extras, px, py, cx, cy, len, img,
      box: [X(c.box[0]), Y(c.box[1]), X(c.box[2]), Y(c.box[3])],
      w0: TAU * f0, z: 0.065 + Math.random() * 0.025, th: 0, w: 0, hy: 0, hv: 0, slope: c.slope,
      rho: (Math.random() < 0.5 ? -1 : 1) * (0.08 + Math.random() * 0.12),
      amp: 0.9 + Math.random() * 0.45, ph1: Math.random() * TAU, ph2: Math.random() * TAU,
      grab: null, busy: false, shown: "", alpha: null, fr: null, hull: null, f: 0,
    };
  });
  const byX = units.slice().sort((p, q) => p.px - q.px);
  const pairs = byX.slice(1).map((u, i) => [byX[i], u] as const);
  const fronts = APPS.charms.filter((c) => c.front).map((c) => {
    const im = pic(c.front!.src, ...at(c.front!.box));
    stage.appendChild(im);
    return im;
  });

  // one body for all of it: the chain's height on a spring (it drops in, it lags a fast scroll), every charm a pendulum on it
  class Rig extends m.Body {
    vEnd = 0;
    time = 0;
    constructor() {
      super(stage, { k: 120, c: 8.5, turn: false, drift: 0.05, idle: 1 });
    }
    step(h: number) {
      const kick = this.v.y - this.vEnd;
      const v0 = this.v.y;
      super.step(h);
      const pull = this.v.y - v0;
      this.vEnd = this.v.y;
      this.time += h;
      const t = this.time;
      const dv = pull + SCROLL * kick;
      knock();
      for (const u of units) {
        let acc = -u.w0 * u.w0 * Math.sin(u.th) - 2 * u.z * u.w0 * u.w + u.f;
        u.f = 0;
        if (this.seen) acc += u.amp * (Math.sin(t * 1.05 + u.ph1) + 0.55 * Math.sin(t * 2.15 + u.ph2));
        if (u.grab) acc += 520 * (u.grab.th - u.th) - 42 * u.w;
        u.w += acc * h + ((SLOPE * u.slope + u.rho) * dv) / LREF;
        u.th += u.w * h;
        if (Math.abs(u.th) > 1.3) {
          u.th = Math.sign(u.th) * 1.3;
          u.w *= -0.3;
        }
        u.hv += (-260 * u.hy - 17 * u.hv) * h;
        u.hy += u.hv * h;
      }
    }
    still() {
      return !this.seen;
    }
    paint() {
      const y = this.p.y + (this.seen ? 0.9 * Math.sin(this.time * 0.9) : 0);
      const tf = Math.abs(y) < 0.004 ? "" : `translate3d(0,${y.toFixed(2)}px,0)`;
      if (tf !== this.shown) {
        stage.style.transform = tf;
        this.shown = tf;
      }
      for (const u of units) {
        const tu = Math.abs(u.th) < 2e-5 && Math.abs(u.hy) < 0.004 ? "" : `translate3d(0,${u.hy.toFixed(2)}px,0) rotate(${u.th.toFixed(5)}rad)`;
        if (tu !== u.shown) {
          u.el.style.transform = tu;
          u.shown = tu;
        }
      }
    }
  }
  const rig = new Rig();

  // knocks: each charm's outline (the convex hull of its picture at rest, at most 24 corners) is swung to where it is, and each
  // pair of neighbours that overlaps (separating axes) is pushed apart along the shortest way out
  const cross = (o: number[], p: number[], q: number[]) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
  function outline(u: Unit): Hull | null {
    const A = u.alpha!;
    const b = u.c.box;
    const kx = (b[2] - b[0]) / A.w;
    const ky = (b[3] - b[1]) / A.h;
    const pts: number[][] = [];
    for (let y = 0; y < A.h; y++) {
      let l = -1;
      let r = -1;
      for (let x = 0; x < A.w; x++)
        if (A.al[y * A.w + x] > 110) {
          if (l < 0) l = x;
          r = x + 1;
        }
      if (l >= 0) pts.push([l, y], [r, y], [l, y + 1], [r, y + 1]);
    }
    if (pts.length < 3) return null;
    pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const lo: number[][] = [];
    const hi: number[][] = [];
    for (const p of pts) {
      while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop();
      lo.push(p);
    }
    for (let i = pts.length - 1; i >= 0; i--) {
      const p = pts[i];
      while (hi.length > 1 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop();
      hi.push(p);
    }
    const H = lo
      .slice(0, -1)
      .concat(hi.slice(0, -1))
      .map(([x, y]) => [X(b[0] + x * kx) - u.px, Y(b[1] + y * ky) - u.py]);
    while (H.length > 24) {
      let best = 0;
      let least = Infinity;
      for (let i = 0; i < H.length; i++) {
        const ar = Math.abs(cross(H[(i + H.length - 1) % H.length], H[i], H[(i + 1) % H.length]));
        if (ar < least) {
          least = ar;
          best = i;
        }
      }
      H.splice(best, 1);
    }
    const n = H.length;
    const v = new Float64Array(n * 2);
    const ax = new Float64Array(n * 2);
    H.forEach(([x, y], i) => {
      v[2 * i] = x;
      v[2 * i + 1] = y;
      const q = H[(i + 1) % n];
      const ex = q[0] - x;
      const ey = q[1] - y;
      const l = Math.hypot(ex, ey) || 1;
      ax[2 * i] = ey / l;
      ax[2 * i + 1] = -ex / l;
    });
    return { n, v, ax, P: new Float64Array(n * 2), AX: new Float64Array(n * 2), x0: 0, x1: 0, y0: 0, y1: 0, cx: 0, cy: 0, jx: 0, jy: 0 };
  }
  function pose(u: Unit) {
    const O = u.hull!;
    const c = Math.cos(u.th);
    const s = Math.sin(u.th);
    const ox0 = u.px;
    const oy0 = u.py + u.hy;
    let x0 = Infinity;
    let x1 = -Infinity;
    let y0 = Infinity;
    let y1 = -Infinity;
    for (let i = 0; i < 2 * O.n; i += 2) {
      const x = O.v[i];
      const y = O.v[i + 1];
      const X1 = ox0 + x * c - y * s;
      const Y1 = oy0 + x * s + y * c;
      O.P[i] = X1;
      O.P[i + 1] = Y1;
      O.AX[i] = O.ax[i] * c - O.ax[i + 1] * s;
      O.AX[i + 1] = O.ax[i] * s + O.ax[i + 1] * c;
      if (X1 < x0) x0 = X1;
      if (X1 > x1) x1 = X1;
      if (Y1 < y0) y0 = Y1;
      if (Y1 > y1) y1 = Y1;
    }
    const dx = (u.cx - u.px) * c - (u.cy - u.py) * s;
    const dy = (u.cx - u.px) * s + (u.cy - u.py) * c;
    O.x0 = x0;
    O.x1 = x1;
    O.y0 = y0;
    O.y1 = y1;
    O.cx = ox0 + dx;
    O.cy = oy0 + dy;
    O.jx = -dy;
    O.jy = dx;
  }
  const span = (O: Hull, x: number, y: number) => {
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i < 2 * O.n; i += 2) {
      const d = O.P[i] * x + O.P[i + 1] * y;
      if (d < lo) lo = d;
      if (d > hi) hi = d;
    }
    return [lo, hi] as const;
  };
  function knock() {
    for (const u of units) if (u.hull) pose(u);
    for (const [a, b] of pairs) {
      const A = a.hull;
      const B = b.hull;
      if (!A || !B || A.x1 <= B.x0 || B.x1 <= A.x0 || A.y1 <= B.y0 || B.y1 <= A.y0) continue;
      let depth = Infinity;
      let nx = 0;
      let ny = 0;
      let apart = false;
      for (const O of [A, B]) {
        for (let i = 0; i < 2 * O.n && !apart; i += 2) {
          const x = O.AX[i];
          const y = O.AX[i + 1];
          const pa = span(A, x, y);
          const pb = span(B, x, y);
          const o = Math.min(pa[1] - pb[0], pb[1] - pa[0]);
          if (o <= 0) apart = true;
          else if (o < depth) {
            depth = o;
            nx = x;
            ny = y;
          }
        }
        if (apart) break;
      }
      if (apart) continue;
      if ((B.cx - A.cx) * nx + (B.cy - A.cy) * ny < 0) {
        nx = -nx;
        ny = -ny;
      }
      const ja = A.jx * nx + A.jy * ny;
      const jb = B.jx * nx + B.jy * ny;
      const closing = a.w * ja - b.w * jb;
      const F = KNOCK * depth + (closing > 0 ? KNOCK_C * closing : 0);
      a.f -= (F * ja) / (a.len * a.len);
      b.f += (F * jb) / (b.len * b.len);
    }
  }

  // the pictures in; then each charm's outline off its picture at rest (half size), to tell a charm from the room around it
  const loaded = (im: HTMLImageElement) =>
    new Promise<boolean>((res) => {
      if (im.complete && im.naturalWidth) res(true);
      else {
        im.addEventListener("load", () => res(im.naturalWidth > 0), { once: true });
        im.addEventListener("error", () => res(false), { once: true });
      }
    });
  const ready = Promise.all([chain, ...fronts, ...units.flatMap((u) => [u.im, ...u.extras])].map(loaded))
    .then((oks) => oks.every(Boolean))
    .then((ok) => {
      if (ok)
        units.forEach((u) => {
          try {
            const k = 0.5;
            const b = u.c.box;
            const i0 = u.img;
            const w = Math.max(1, Math.round((b[2] - b[0]) * k));
            const h = Math.max(1, Math.round((b[3] - b[1]) * k));
            const c = D.createElement("canvas");
            c.width = w;
            c.height = h;
            const g = c.getContext("2d", { willReadFrequently: true })!;
            g.drawImage(u.im, (b[0] - i0[0]) * K, (b[1] - i0[1]) * K, (b[2] - b[0]) * K, (b[3] - b[1]) * K, 0, 0, w, h);
            const px = g.getImageData(0, 0, w, h).data;
            const al = new Uint8Array(w * h);
            for (let j = 0; j < al.length; j++) al[j] = px[j * 4 + 3];
            u.alpha = { w, h, al };
            u.hull = outline(u);
          } catch {
            u.alpha = null;
            u.hull = null;
          }
        });
      return ok;
    });

  // the turns: frame 0 is the charm's own picture; the other 23 come in once the section is near
  function frames(u: Unit) {
    if (!u.fr) {
      u.fr = Promise.all(
        Array.from({ length: N }, (_, i) =>
          i === 0
            ? Promise.resolve<HTMLImageElement | null>(u.im)
            : new Promise<HTMLImageElement | null>((res) => {
                const im = new Image();
                im.decoding = "async";
                im.onload = () => im.decode().then(() => res(im), () => res(im));
                im.onerror = () => res(null);
                void picked.then(() => {
                  im.src = file(`${u.c.src}${String(i).padStart(2, "0")}.webp`);
                });
              }),
        ),
      );
    }
    return u.fr;
  }
  m.when(still, () => units.forEach((u) => void frames(u)), 0, "900px 0px 900px 0px");
  const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  function spin(u: Unit, dur = TURN_MS) {
    if (u.busy || !swapped) return;
    u.busy = true;
    void frames(u).then((fs) => {
      const g = u.cv.getContext("2d");
      if (fs.some((f) => !f) || !g) {
        u.busy = false;
        return;
      }
      const b = u.c.box;
      const i0 = u.img;
      const bw = b[2] - b[0];
      const bh = b[3] - b[1];
      const w = Math.min(bw * K, Math.round(parseFloat(u.cv.style.width) * m.zoom() * Math.min(2 * K, devicePixelRatio || 1)));
      const h = Math.round((w * bh) / bw);
      if (u.cv.width !== w) {
        u.cv.width = w;
        u.cv.height = h;
      }
      g.imageSmoothingQuality = "high";
      const draw = (i: number) => {
        const f = fs[i % N]!;
        g.clearRect(0, 0, u.cv.width, u.cv.height);
        if (f === u.im) g.drawImage(f, (b[0] - i0[0]) * K, (b[1] - i0[1]) * K, bw * K, bh * K, 0, 0, u.cv.width, u.cv.height);
        else g.drawImage(f, 0, 0, u.cv.width, u.cv.height);
      };
      draw(0);
      u.cv.style.display = "block";
      u.im.style.visibility = "hidden";
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = clamp((now - t0) / dur, 0, 1);
        draw(Math.round(ease(p) * N));
        if (p < 1) requestAnimationFrame(tick);
        else {
          u.im.style.visibility = "";
          u.cv.style.display = "none";
          u.busy = false;
        }
      };
      requestAnimationFrame(tick);
    });
  }
  const turn = (u: Unit) => {
    spin(u);
    u.hv -= 95;
    rig.wake();
  };

  // the pointer: the stage's place on screen is measured at most once a frame and moved by the scroll in between
  let sr: { t: number; left: number; top: number; k: number; sx: number; sy: number } | null = null;
  const toStage = (x: number, y: number): Pt => {
    const now = performance.now();
    if (!sr || now - sr.t > 16 || sr.sy !== scrollY || sr.sx !== scrollX) {
      const r = stage.getBoundingClientRect();
      sr = { t: now, left: r.left, top: r.top - rig.p.y * (r.width / (stage.offsetWidth || 1)), k: stage.offsetWidth / (r.width || 1), sx: scrollX, sy: scrollY };
    }
    return { x: (x - sr.left) * sr.k, y: (y - sr.top) * sr.k - rig.p.y };
  };
  const local = (u: Unit, p: Pt): Pt => {
    const dx = p.x - u.px;
    const dy = p.y - u.py - u.hy;
    const c = Math.cos(-u.th);
    const s = Math.sin(-u.th);
    return { x: u.px + dx * c - dy * s, y: u.py + dx * s + dy * c };
  };
  const onCharm = (u: Unit, p: Pt, slack: number) => {
    const q = local(u, p);
    const b = u.box;
    if (q.x < b[0] - slack || q.x > b[2] + slack || q.y < b[1] - slack || q.y > b[3] + slack) return false;
    if (!u.alpha) return true;
    const A = u.alpha;
    const step = (slack * A.w) / (b[2] - b[0]);
    for (const [dx, dy] of [[0, 0], [step, 0], [-step, 0], [0, step], [0, -step]]) {
      const ix = Math.floor(((q.x - b[0]) / (b[2] - b[0])) * A.w + dx);
      const iy = Math.floor(((q.y - b[1]) / (b[3] - b[1])) * A.h + dy);
      if (ix >= 0 && iy >= 0 && ix < A.w && iy < A.h && A.al[iy * A.w + ix] > 40) return true;
    }
    return false;
  };
  const topmost = (p: Pt, slack: number) => {
    for (let i = units.length - 1; i >= 0; i--) if (onCharm(units[i], p, slack)) return units[i];
    return null;
  };

  let last: { x: number; y: number; t: number; sy?: number } | null = null;
  let held: Unit | null = null;
  let tap: { u: Unit; x: number; y: number; t: number; p: Pt } | null = null;
  let shownCursor = "";
  m.on(window, "pointermove", (e: PointerEvent) => {
    if (!swapped) return;
    const p = toStage(e.clientX, e.clientY);
    const now = performance.now();
    if (held?.grab) {
      const u = held;
      const g = held.grab;
      const dx = p.x - u.px;
      const dy = p.y - u.py - u.hy;
      if (Math.hypot(dx, dy) > 10) {
        let th = Math.atan2(dy, dx) - g.a0;
        while (th - u.th > Math.PI) th -= TAU;
        while (th - u.th < -Math.PI) th += TAU;
        g.th = clamp(th, -1.2, 1.2);
      }
      if (Math.abs(e.clientX - g.x0) + Math.abs(e.clientY - g.y0) > 5) g.moved = true;
      rig.wake();
      last = { x: p.x, y: p.y, t: now };
      return;
    }
    if (!rig.seen || e.pointerType === "touch") {
      last = null;
      return;
    }
    // a passing pointer only carries a charm along the way it goes (its swing eased toward the pointer's speed, never past it)
    const dt = last ? Math.min(0.05, Math.max(0.004, (now - last.t) / 1000)) : 0;
    const vx = last && last.sy === scrollY ? (p.x - last.x) / dt : 0;
    let any = false;
    for (let i = units.length - 1; i >= 0; i--) {
      const u = units[i];
      if (!onCharm(u, p, 6)) continue;
      any = true;
      if (vx) {
        const q = local(u, p);
        const lever = Math.max(18, q.y - u.py);
        const want = clamp((-vx / lever) * 0.15, -3.5, 3.5);
        if (Math.abs(want) > Math.abs(u.w) || Math.sign(want) !== Math.sign(u.w)) u.w += (want - u.w) * (1 - Math.exp(-12 * dt));
        rig.wake();
      }
    }
    const cur = any ? "grab" : "";
    if (cur !== shownCursor) {
      apps.style.cursor = cur;
      shownCursor = cur;
    }
    last = { x: p.x, y: p.y, t: now, sy: scrollY };
  }, { passive: true });
  m.on(window, "pointerdown", (e: PointerEvent) => {
    if (!swapped || !rig.seen || e.button > 0) return;
    const p = toStage(e.clientX, e.clientY);
    const u = topmost(p, 6);
    if (!u) return;
    if (e.pointerType === "touch") {
      tap = { u, x: e.clientX, y: e.clientY, t: performance.now(), p };
      return;
    }
    e.preventDefault();
    const dx = p.x - u.px;
    const dy = p.y - u.py - u.hy;
    u.grab = { a0: Math.atan2(dy, dx) - u.th, th: u.th, x0: e.clientX, y0: e.clientY, moved: false, p };
    held = u;
    R.classList.add("grabbing");
    rig.wake();
  });
  const shove = (u: Unit, p: Pt) => {
    u.w += (local(u, p).x < u.cx ? -1 : 1) * 1.9;
    rig.wake();
  };
  const letGo = (e: PointerEvent) => {
    if (held?.grab) {
      const u = held;
      const g = held.grab;
      u.grab = null;
      held = null;
      R.classList.remove("grabbing");
      if (!g.moved) {
        shove(u, g.p);
        turn(u);
      }
      rig.wake();
    }
    if (tap && e.type === "pointerup" && performance.now() - tap.t < 400 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 10) {
      shove(tap.u, tap.p);
      turn(tap.u);
    }
    tap = null;
  };
  m.on(window, "pointerup", letGo);
  m.on(window, "pointercancel", letGo);

  // hung: the layers take the still's place (the still stays, unseen, for screen readers) and the chain drops in
  still.classList.add("m-wait");
  const swap = () => {
    swapped = true;
    place();
    still.style.opacity = "0";
    still.classList.remove("m-wait");
    stage.style.opacity = "";
  };
  m.when(still, () => {
    let decided = false;
    const go = (ok: boolean) => {
      if (decided) return;
      decided = true;
      if (!ok) {
        still.classList.remove("m-wait");
        still.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
        void ready.then((fine) => {
          if (fine) m.later(swap, 2600);
        });
        return;
      }
      swap();
      stage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
      rig.p.y = -DROP;
      rig.v.y = 0;
      rig.vEnd = 0;
      units.forEach((u) => {
        u.th = (Math.random() < 0.5 ? -1 : 1) * (0.05 + Math.random() * 0.07);
        u.w = 0;
      });
      rig.wake();
    };
    void ready.then(go);
    m.later(() => go(false), 1500);
  }, 0.35);
}
