// The hero phone's screen: the real iPhone app photographed as one tall conversation (the lab's tools/pack_screen.py),
// played back on a canvas. Messages and cards come in one by one (cursor = how many are in), the conversation scrolls to
// keep the newest in view, and the app's own header and message bar sit on top. In the phone layout (windowed) the messages
// are drawn only between the two and fade out at their edges: the header's picture is see-through below its title (the
// app's own blur), and on the small phone a message under it read as one on top of the other (Caleb, 2026-12-12). Every
// pixel is from the capture except the Dynamic Island and the reels, which play where a Preview card's still sits. No three.js here: the 3D phone makes its
// texture from this canvas, and the flat phone (no WebGL) lays the canvas itself over the still.
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** How far (screen points) the windowed messages fade out under the header and above the message bar. */
const FADE_TOP = 24, FADE_FOOT = 14;

type ClipInfo = { src: string; at: number; rect: [number, number, number, number]; r: number; hole?: [number, number, number] };
type Band = { y0: number; y1: number; role: string; kind: string; video?: ClipInfo };
type Tile = { file: string; y: number; h: number };
export type ScreenMeta = {
  scale: number;
  width: number;
  height: number;
  background: string;
  viewport: { y: number; h: number };
  scrollMax: number;
  header: { file: string; h: number };
  composer: { file: string; y: number; h: number };
  tiles: Tile[];
  bands: Band[];
};
type Clip = { el: HTMLVideoElement; v: ClipInfo; band: number; on: boolean; mix: number; shown: number; wait: number; fresh: boolean; frameCb: number | null };

export type Screen = Awaited<ReturnType<typeof makeScreen>>;

/**
 * The conversation's folder under the hero's: screen/ is drawn at 2x of the app's points, screen-x3/ at 3x (the iPhone's own
 * capture), for screens denser than 2x, where the 2x picture would be drawn larger than itself.
 */
export const screenDir = () => ((window.devicePixelRatio || 1) > 2.2 ? "screen-x3/" : "screen/");

// the capture's pictures were uploaded as .webp; screen.json may still name the .png originals
const uploaded = (file: string) => file.replace(/\.(png|jpe?g)$/i, ".webp");

/**
 * Loads the conversation (only its first tile is waited for; the rest is drawn once it is in) and draws its opening.
 * windowed: the messages only between the header and the message bar (the phone layout).
 */
export async function makeScreen(base: string, clipBase: string, signal?: AbortSignal, windowed = false) {
  const res = await fetch(base + "screen.json", { signal });
  if (!res.ok) throw new Error(`screen.json ${res.status}`);
  const meta = (await res.json()) as ScreenMeta;
  const load = (f: string) =>
    new Promise<HTMLImageElement>((ok, fail) => {
      const im = new Image();
      im.crossOrigin = "anonymous";
      im.decoding = "async";
      im.onload = () => ok(im);
      im.onerror = () => fail(new Error(`no ${f}`));
      im.src = base + uploaded(f);
    });
  const tiles: (HTMLImageElement | null)[] = meta.tiles.map(() => null);
  const [first, header, composer] = await Promise.all([load(meta.tiles[0].file), load(meta.header.file), load(meta.composer.file)]);
  tiles[0] = first;
  let last = "";
  let disposed = false;
  meta.tiles.slice(1).forEach((t, k) =>
    load(t.file).then(
      (im) => {
        if (disposed) return;
        tiles[k + 1] = im;
        last = "";
      },
      () => {},
    ),
  );
  const S = meta.scale, W = meta.width, H = meta.height;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(W * S);
  canvas.height = Math.round(H * S);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no 2d canvas");
  const bands = meta.bands, n = bands.length;
  const viewBottom = meta.composer.y - 10; // the newest message rests just above the message bar
  const px = (v: number) => Math.round(v * S) / S;
  // the messages' window, between the header and the message bar, and its two fades in the screen's own colour
  const top = meta.header.h, foot = meta.composer.y;
  const clear = meta.background.replace(/^#?([0-9a-f]{6})$/i, (_, h: string) => `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4), 16)},0)`);
  const fadeTop = ctx.createLinearGradient(0, top, 0, top + FADE_TOP);
  fadeTop.addColorStop(0, meta.background);
  fadeTop.addColorStop(1, clear);
  const fadeFoot = ctx.createLinearGradient(0, foot - FADE_FOOT, 0, foot);
  fadeFoot.addColorStop(0, clear);
  fadeFoot.addColorStop(1, meta.background);

  // One <video> per Preview card. It starts a moment after its card has landed (as if tapped), from the very frame the
  // card's still shows, so the picture simply starts to move.
  const clips: Clip[] = [];
  bands.forEach((b, band) => {
    if (!b.video) return;
    const el = document.createElement("video");
    el.crossOrigin = "anonymous";
    el.muted = true;
    el.loop = true;
    el.playsInline = true;
    el.preload = "auto";
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.src = clipBase + b.video.src;
    const c: Clip = { el, v: b.video, band, on: false, mix: 0, shown: 0, wait: 0, fresh: false, frameCb: null };
    if ("requestVideoFrameCallback" in el) {
      const f = () => {
        c.fresh = true;
        if (!disposed) c.frameCb = el.requestVideoFrameCallback(f);
      };
      c.frameCb = el.requestVideoFrameCallback(f);
    }
    clips.push(c);
  });
  const ready = (c: Clip) => c.el.readyState >= 2 && !c.el.seeking;
  function play(c: Clip) {
    c.on = true;
    try {
      c.el.currentTime = c.v.at;
    } catch {
      // not loaded yet: it starts from its first frame
    }
    c.el.play().catch(() => {});
  }
  function pause(c: Clip) {
    c.on = false;
    c.el.pause();
  }
  function reset() {
    for (const c of clips) {
      if (c.on) pause(c);
      c.mix = 0;
      c.wait = 0;
    }
    last = "";
  }
  function hold() {
    for (const c of clips) {
      c.wait = 0;
      if (c.on) pause(c);
    }
  }

  /** Where the conversation is scrolled to when `cursor` bands are in. */
  function scrollFor(cursor: number) {
    const c = clamp(cursor, 0, n), i = Math.min(n - 1, Math.floor(c)), f = c - i;
    const before = i > 0 ? bands[i - 1].y1 : 0;
    const bottom = lerp(before, bands[i].y1, i >= n - 1 && c >= n ? 1 : smooth(f));
    return clamp(bottom - (viewBottom - meta.viewport.y), 0, meta.scrollMax);
  }

  /** dt: seconds since the last draw (0 = only draw); live: the phone is on screen, so its reels may play. True when it drew. */
  function draw(cursor: number, scroll: number, dt = 0, live = true) {
    let moved = false;
    for (const c of clips) {
      const y = meta.viewport.y + c.v.rect[1] - scroll;
      const seen = y + c.v.rect[3] > meta.header.h + 40 && y < meta.composer.y - 40; // a good part of it in view
      const want = live && cursor - c.band >= 0.999 && seen;
      c.wait = want ? c.wait + dt : 0;
      const go = want && c.wait > 0.5;
      if (go && !c.on) play(c);
      if (!go && c.on) pause(c);
      c.mix = go && ready(c) ? Math.min(1, c.mix + dt / 0.35) : Math.max(0, c.mix - dt / 0.2);
      if (c.mix !== c.shown || (c.mix > 0 && (c.fresh || c.frameCb === null))) moved = true;
    }
    const key = cursor.toFixed(3) + "|" + scroll.toFixed(2);
    if (key === last && !moved) return false;
    last = key;
    const g = ctx!;
    g.setTransform(S, 0, 0, S, 0, 0);
    g.globalAlpha = 1;
    g.fillStyle = meta.background;
    g.fillRect(0, 0, W, H);
    g.save();
    if (windowed) {
      g.beginPath();
      g.rect(0, top, W, foot - top);
      g.clip();
    }
    for (let i = 0; i < n; i++) {
      const p = smooth(clamp(cursor - i, 0, 1));
      if (p <= 0) break;
      const b = bands[i];
      const y = px(meta.viewport.y + b.y0 - scroll + (1 - p) * 22);
      if (y > H || y + (b.y1 - b.y0) < 0) continue;
      g.globalAlpha = p;
      for (let k = 0; k < tiles.length; k++) {
        const t = meta.tiles[k], a = Math.max(b.y0, t.y), z = Math.min(b.y1, t.y + t.h), im = tiles[k];
        if (z > a && im) g.drawImage(im, 0, (a - t.y) * S, W * S, (z - a) * S, 0, y + (a - b.y0), W, z - a);
      }
      const c = b.video && clips.find((q) => q.band === i);
      if (!c) continue;
      c.shown = c.mix;
      c.fresh = false;
      if (c.mix <= 0 || c.el.readyState < 2) continue;
      const [vx, vy, vw, vh] = c.v.rect, at = y + (vy - b.y0);
      g.save();
      g.beginPath();
      g.roundRect(vx, at, vw, vh, c.v.r);
      if (c.v.hole) {
        const [hx, hy, hr] = c.v.hole;
        g.moveTo(hx + hr, at + (hy - vy));
        g.arc(hx, at + (hy - vy), hr, 0, Math.PI * 2);
      }
      g.clip("evenodd");
      g.globalAlpha = p * smooth(c.mix);
      g.drawImage(c.el, vx, at, vw, vh);
      g.restore();
    }
    g.restore();
    g.globalAlpha = 1;
    if (windowed) {
      g.fillStyle = fadeTop;
      g.fillRect(0, top, W, FADE_TOP);
      g.fillStyle = fadeFoot;
      g.fillRect(0, foot - FADE_FOOT, W, FADE_FOOT);
    }
    g.drawImage(header, 0, 0, W, meta.header.h);
    g.drawImage(composer, 0, meta.composer.y, W, meta.composer.h);
    g.fillStyle = "#000"; // the Dynamic Island
    g.beginPath();
    g.roundRect(W / 2 - 63, 14, 126, 37, 18.5);
    g.fill();
    return true;
  }

  /** Stops the reels and lets go of their media. */
  function dispose() {
    disposed = true;
    for (const c of clips) {
      if (c.frameCb !== null && "cancelVideoFrameCallback" in c.el) c.el.cancelVideoFrameCallback(c.frameCb);
      c.el.pause();
      c.el.removeAttribute("src");
      c.el.load();
    }
    canvas.width = canvas.height = 0;
  }

  draw(0, 0);
  return { meta, canvas, draw, scrollFor, reset, hold, dispose };
}
