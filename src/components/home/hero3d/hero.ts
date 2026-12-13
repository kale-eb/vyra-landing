// The hero, live: the lab's three.js phone and keychain (2026-12-finals-live/hero3d, forked from 2026-12-charms-play) drawn
// over the hero still. The phone bobs and turns a little toward the pointer; every charm swings on its own ball chain, is
// carried along by a passing pointer, can be grabbed and thrown; scrolling shakes the bunch a little. The screen is the
// whole conversation (talk.ts): it plays by itself, and a wheel, drag or swipe over it scrolls it by hand.
// In the phone layout (phone: true) the phone is drawn alone, without its keychain or the eyelet it hangs from, in its own
// shot (shot.ts: close to upright in the middle of its box; Caleb, 2026-12-12: "the phone is sooo tilted and sooo off
// centered"). Nothing on the page is caught (no pointer, wheel or touch): the phone's page holds it in the window while
// the page's scroll plays the conversation (talk.scrub, pinShare), clipped between the app's header and message bar.
// With keys (the phone layout's hero from Dec 12, Sulan's option 2) the phone keeps the board's lean and its keychain, in the
// board's art box drawn at the window's width (shot.ts KEYS_BOX), and its screen scrolls by itself in a thumb's flicks
// (talk.sweep); nothing is caught there either: the page's scroll tips the phone on a spring and the keychain swings off its
// eyelet (TIP).
//
// The scene is laid out in the section's own px (1440 wide), so the board's CSS zoom only changes how many pixels the
// canvas draws. It is drawn through the stills' own camera so it lands on them: the lab's blender/hero.py (phone2.camera)
// shot the phone with an 85 mm lens on a 36 mm sensor from 46.28 cm, aimed 3.2 cm right of the phone's centre, 19.6 cm of
// picture over 2000 px, and the finals builder draws that picture at 0.3701 of its size (37.77 px per cm in the section).
// Same lens, same place (an off-centre view, setViewOffset), the phone in the stills' pose, the keychain in their layout.
import * as THREE from "three";
import { PX, clamp, damp, rad, studioEnv, Beads, disposeTree } from "./kit";
import { makeScreen, screenDir, type Screen } from "./screen";
import { makeTalk, pinShare, STILL_BANDS } from "./talk";
import { makeBunch, type Look, type ModelsInfo } from "./bunch";
import { listeners } from "./events";
import { hasWebGL } from "./webgl";
import { KEYS_BOX, KEYS_ROOM, PHONE_BOX, PHONE_POSE, PHONE_ROOM } from "./shot";

const BOARD_W = 1440;
const PHONE_CM = 15.28, CAM_CM = 46.278, PXCM = (2000 / 19.6) * 0.37013;
const POSE = { roll: -18, yaw: -15, pitch: 4 };
// Per look: where the lens's axis lands in the section and where the phone's centre sits (px), measured with the art box
// at ART_AT; the charms' centimetres per model unit and single-charm sizes read off the stills.
const LOOKS = {
  candy: { axis: [1032.05, 458.53], rest: [911.14, 458.53], charmCm: 2.4, sizes: { plane: 1.18 } },
  voxel: { axis: [1052.04, 458.53], rest: [931.14, 458.53], charmCm: 2.4, sizes: { bulb: 0.93, plane: 0.8 } },
} as const;
/** Where the art box stood (section px) when LOOKS was measured; a later layout moves the scene by the art box's move. */
const ART_AT = { candy: [711, 147], voxel: [731, 147] } as const;
const CASE = "#2A62F0";
const LOAD_LIMIT = 8000;
/**
 * The board's canvas, in the section's px: the phone never draws left of BOARD_X0, and a charm dragged or thrown to the
 * right swings out to about BOARD_REACH past the section's right edge, so the canvas runs on over the window beside the
 * board rather than ending at the section's edge (Ethan Chen via Caleb, 2026-12-13: the keychain "cut out on the right").
 * Where the window ends sooner, its edge less EDGE stops the charms (bunch.setEdge).
 */
const BOARD_X0 = 560, BOARD_REACH = 260, EDGE = 12;
/**
 * The handover from the still: the canvas fades in over the still at its rest pose (same place, same conversation), then
 * the still's layers are hidden and the keychain is given a light push, so the picture reads as coming alive in place.
 */
const FADE = 0.35, NUDGE = 0.4;
/**
 * With keys nothing points at the phone, so the page's scroll moves it instead (Sulan, 2026-12-13: "animate it so that the
 * keychain with the charms animates when we scroll on phone"): the phone tips on a spring the way the page goes, up to TIP
 * degrees from TIP_V section px/s (a gentle scroll already shows: the tip grows as the speed's square root), and floats a
 * little behind it (LAG px at that speed); the eyelet moves with it and the keychain swings off it, then settles when the
 * page stops.
 */
const TIP = 7, TIP_V = 2600, TIP_K = 64, TIP_C = 6.5, LAG = 14;

export type HeroOptions = {
  /** The hero section (1440 wide in its own px). */
  section: HTMLElement;
  /** #hero-art: the still's two layers (.kc-phone, .kc-keys), hidden while the 3D shows. */
  art: HTMLElement;
  look?: Look;
  /** The folder that holds models/, screen/ and video/ (with its trailing slash). */
  base: string;
  /** Aborting it ends a mount in progress, which then resolves { ok: false }. */
  signal?: AbortSignal;
  /** The phone layout: the art box is drawn at the phone's width and only the page's scroll moves the conversation. */
  phone?: boolean;
  /** With phone: the board's shot (the leaning phone and its keychain) in the art box, the screen scrolling by itself. */
  keys?: boolean;
};
export type HeroHandle = {
  ok: true;
  /** Hands over from the still to the live scene. */
  start(): void;
  /** Stops drawing and shows the still again; start() may follow. */
  stop(): void;
  /** stop(), then removes the canvas and every listener and frees the GPU. */
  dispose(): void;
};
export type HeroResult = HeroHandle | { ok: false };

/** The art box's place in the section, in layout px (the art's entrance transform is not in it). */
function artOffset(art: HTMLElement, section: HTMLElement) {
  let x = 0, y = 0;
  for (let e: Element | null = art; e && e !== section && e instanceof HTMLElement; e = e.offsetParent) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return [x, y] as const;
}

/**
 * Loads the scene and draws its first frame, hidden. Resolves { ok: true } with nothing on the page changed until start(),
 * or { ok: false } (no WebGL, a file did not load, over 8 s, aborted) with the page left exactly as it was.
 */
export async function mountHero(opts: HeroOptions): Promise<HeroResult> {
  const { section, art, base, signal } = opts;
  const look: Look = opts.look === "voxel" ? "voxel" : "candy";
  const phone = !!opts.phone;
  const keys = phone && !!opts.keys;
  // the phone layout's own shot (the phone alone), as against the board's shot, whole (the board) or its art box (keys)
  const lone = phone && !keys;
  const FAIL = { ok: false } as const;
  if (!section || !art || signal?.aborted || !hasWebGL()) return FAIL;
  const sr = section.getBoundingClientRect();
  // the phone layout's scene is its own box (shot.ts), the board's the whole section; with keys the board's, at its art box
  const W = lone ? PHONE_BOX[0] : BOARD_W;
  const H = lone ? PHONE_BOX[1] : keys ? 1000 : sr.width > 0 && sr.height > 0 ? Math.round((W * sr.height) / sr.width) : 1000;
  const [ax, ay] = keys ? ART_AT[look] : phone ? [0, 0] : artOffset(art, section);
  // the part of the scene (its px) the canvas shows: the section from left of the phone to past its right edge, the phone's
  // box with the room for its bob, or the board's art box with the room for the bob and the keychain's swing
  const win = keys
    ? { x: ax - KEYS_ROOM, y: ay - KEYS_ROOM, w: KEYS_BOX[0] + 2 * KEYS_ROOM, h: KEYS_BOX[1] + 2 * KEYS_ROOM }
    : phone
      ? { x: -PHONE_ROOM, y: -PHONE_ROOM, w: W + 2 * PHONE_ROOM, h: H + 2 * PHONE_ROOM }
      : { x: BOARD_X0, y: 0, w: W + BOARD_REACH - BOARD_X0, h: H };
  const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(4)}%`;
  const canvas = document.createElement("canvas");
  canvas.className = "hero3d";
  canvas.setAttribute("aria-hidden", "true");
  // inside the art box, so the page's entrance for the art carries it, but placed in the section (on a phone, in the
  // art box's own proportions, so it scales with the box)
  const place = keys
    ? `left:${pct(-KEYS_ROOM, KEYS_BOX[0])};top:${pct(-KEYS_ROOM, KEYS_BOX[1])};width:${pct(win.w, KEYS_BOX[0])};height:${pct(win.h, KEYS_BOX[1])}`
    : phone
      ? `left:${pct(win.x, W)};top:${pct(win.y, H)};width:${pct(win.w, W)};height:${pct(win.h, H)}`
      : `left:${win.x - ax}px;top:${win.y - ay}px;width:${win.w}px;height:${win.h}px`;
  canvas.style.cssText = `position:absolute;${place};max-width:none;pointer-events:none;visibility:hidden;opacity:0;display:block`;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch (e) {
    console.warn("hero3d: no WebGL", e);
    return FAIL;
  }
  art.append(canvas);

  let alive = true;
  const { on, off } = listeners();
  const teardown: (() => void)[] = [];
  let scene: THREE.Scene | null = null;
  let screen: Screen | null = null;
  const cleanup = () => {
    if (!alive) return;
    alive = false;
    off();
    teardown.splice(0).forEach((f) => f());
    if (scene) {
      disposeTree(scene);
      scene.environment?.dispose();
    }
    screen?.dispose();
    try {
      renderer.dispose();
      renderer.forceContextLoss();
    } catch {
      // the context is gone already
    }
    canvas.remove();
  };

  let limit = 0;
  const timeout = new Promise<null>((res) => (limit = window.setTimeout(() => res(null), LOAD_LIMIT)));
  const aborted = new Promise<null>((res) => signal?.addEventListener("abort", () => res(null), { once: true }));
  try {
    const made = await Promise.race([build(), timeout, aborted]);
    if (!made || !alive) {
      cleanup();
      return FAIL;
    }
    return made;
  } catch (e) {
    if (!signal?.aborted) console.warn("hero3d: did not start", e);
    cleanup();
    return FAIL;
  } finally {
    clearTimeout(limit);
  }

  async function build(): Promise<HeroHandle | null> {
    // ---- the stage: the section's 1440 px wide box, one world unit = 100 of them at z = 0 -----------------------------
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setPixelRatio(1);
    const sc = (scene = new THREE.Scene());
    const dx = ax - ART_AT[look][0], dy = ay - ART_AT[look][1], L = LOOKS[look];
    // the phone layout's shot: the lens on the middle of the phone's box and the phone's centre there, in its own pose
    const REST = lone ? { x: W / 2, y: H / 2, h: PHONE_CM * PXCM } : { x: L.rest[0] + dx, y: L.rest[1] + dy, h: PHONE_CM * PXCM };
    const P = lone ? PHONE_POSE : POSE;
    const dist = (CAM_CM * PXCM) / PX; // world units (100 px at the phone's plane)
    const pu = lone ? W / 2 : L.axis[0] + dx, pv = lone ? H / 2 : L.axis[1] + dy; // the lens's axis, in the section's px
    const fw = 2 * Math.max(pu, W - pu), fh = 2 * Math.max(pv, H - pv);
    const camera = new THREE.PerspectiveCamera((2 * Math.atan(fh / 2 / PX / dist) * 180) / Math.PI, fw / fh, 1, dist + 30);
    camera.setViewOffset(fw, fh, fw / 2 - pu + win.x, fh / 2 - pv + win.y, win.w, win.h);
    camera.position.set(0, 0, dist);
    camera.updateProjectionMatrix();
    // section px -> world (the axis is the world's origin; z toward the camera), and back
    const world = (x: number, y: number, z = 0, out = new THREE.Vector3()) => {
      const k = (dist - z) / dist;
      return out.set(((x - pu) / PX) * k, (-(y - pv) / PX) * k, z);
    };
    const toPx = (v: THREE.Vector3): [number, number] => {
      const k = dist / (dist - v.z);
      return [pu + v.x * PX * k, pv - v.y * PX * k];
    };
    sc.environment = studioEnv(renderer);
    const key = new THREE.DirectionalLight(0xffffff, 1.9);
    key.position.set(-7, 10, 14);
    sc.add(key);
    sc.add(new THREE.HemisphereLight(0xffffff, 0xb9c6ea, 0.7));
    const beads = new Beads(sc);

    const res = await fetch(base + "models/models.json", { signal });
    if (!res.ok) throw new Error(`models.json ${res.status}`);
    const info = (await res.json()) as ModelsInfo;
    if (!alive) return null;
    const scr = await makeScreen(base + screenDir(), base + "video/", signal, phone);
    if (!alive) {
      scr.dispose();
      return null;
    }
    screen = scr;
    const tex = new THREE.CanvasTexture(scr.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = false;
    tex.anisotropy = 8;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    teardown.push(() => tex.dispose());
    const bunch = await makeBunch(sc, dist, beads, info, tex, { look, base, charmCm: L.charmCm, sizes: L.sizes });
    if (!alive) {
      disposeTree(bunch.root);
      return null;
    }
    bunch.setCase(CASE);
    // the phone layout's own shot draws the phone alone
    if (lone) bunch.show(false);
    const display = bunch.display;

    // ---- state ----------------------------------------------------------------------------------------------------------
    const env = { time: 0, px: 0, py: 0, pvx: 0, pvy: 0, mx: -999, my: -999, tx: 0, ty: 0, scrollV: 0 };
    const par = { x: 0, y: 0 };
    // keys: how far the scroll has tipped the phone (degrees) and how fast it is tipping
    const tip = { a: 0, v: 0 };
    const wv = new THREE.Vector3();
    const html = document.documentElement;
    const dpr = () => Math.min(3, window.devicePixelRatio || 1);
    let started = false, running = false, raf = 0, lastT = 0, fade = 0, holding = false, seen = true;
    let lastTop: number | null = null, grabCursor = "";
    let client: { x: number; y: number } | null = null, last: { x: number; y: number } | null = null;
    // The display's picture fills its rectangle (uv 0..1, v down the screen), so its corners (TL, TR, BR, BL) are those of
    // its box, in the mesh's own space (the compressed model scales that space on its node).
    display.geometry.computeBoundingBox();
    const bb = display.geometry.boundingBox ?? new THREE.Box3();
    const midY = (bb.min.y + bb.max.y) / 2;
    const screenCorners = [
      new THREE.Vector3(bb.min.x, midY, bb.min.z),
      new THREE.Vector3(bb.max.x, midY, bb.min.z),
      new THREE.Vector3(bb.max.x, midY, bb.max.z),
      new THREE.Vector3(bb.min.x, midY, bb.max.z),
    ];
    const corner = new THREE.Vector3();
    const screenPx = () => screenCorners.map((c) => toPx(corner.copy(c).applyMatrix4(display.matrixWorld)));

    // The canvas's place on the screen without a layout read every frame: measured on resize (and every 2 s, in case
    // the page above it changed); scrolling only moves it by the scroll.
    let at: { x: number; y: number; width: number; height: number; view: number } | null = null, atT = 0;
    let box: { left: number; top: number; width: number; height: number } | null = null;
    const measure = () => {
      const r = canvas.getBoundingClientRect();
      atT = performance.now();
      return (at = { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height, view: html.clientWidth });
    };
    function rect() {
      const a = !at || performance.now() - atT > 2000 ? measure() : at;
      return (box = { left: a.x - scrollX, top: a.y - scrollY, width: a.width, height: a.height });
    }
    function fitBuffer(r: { width: number; height: number }) {
      const bw = Math.max(2, Math.round(r.width * dpr())), bh = Math.max(2, Math.round(r.height * dpr()));
      if (canvas.width !== bw || canvas.height !== bh) renderer.setSize(bw, bh, false);
    }
    // the screen's corners in client px as the phone was drawn last (the hit test of the wheel, the drag and the swipe)
    const talk = makeTalk(scr, () => {
      if (!started || !box) return null;
      const b = box, z = b.width / win.w;
      return screenPx().map(([sx, sy]) => [b.left + (sx - win.x) * z, b.top + (sy - win.y) * z] as [number, number]);
    });
    if (keys) talk.sweep(true);
    // the pointer in the section's px and on the plane z = 0, from where it is on the screen now: the canvas scrolls
    // with the page, so a pointer that stays put moves through the scene as the page moves
    function local(r: { left: number; top: number; width: number; height: number }) {
      if (!client) {
        env.mx = -999;
        env.my = -999;
        last = null;
        return;
      }
      env.mx = win.x + ((client.x - r.left) * win.w) / (r.width || 1);
      env.my = win.y + ((client.y - r.top) * win.h) / (r.height || 1);
      world(env.mx, env.my, 0, wv);
      env.tx = wv.x;
      env.ty = wv.y;
    }

    function pose(dt: number) {
      const away = env.mx < -900;
      par.x = damp(par.x, away ? 0 : clamp((env.mx / W - 0.5) * 2, -1, 1), 4, dt);
      par.y = damp(par.y, away ? 0 : clamp((env.my / H - 0.5) * 2, -1, 1), 4, dt);
      if (keys) {
        const s = clamp(env.scrollV / TIP_V, -1, 1), want = Math.sign(s) * Math.sqrt(Math.abs(s)) * TIP;
        tip.v += (-TIP_K * (tip.a - want) - TIP_C * tip.v) * dt;
        tip.a += tip.v * dt;
      }
      const p = bunch.pose;
      world(REST.x, REST.y, 0, wv);
      p.x = wv.x;
      // the page going down carries the phone up the screen: it tips upright a little and lags a touch below its place
      p.y = wv.y + Math.sin(env.time * 0.9) * 0.035 - ((tip.a / TIP) * LAG) / PX;
      p.height = REST.h;
      p.roll = rad(P.roll + Math.sin(env.time * 0.6) * 0.5 + tip.a);
      p.yaw = rad(P.yaw + par.x * 5 - tip.a * 0.35);
      p.pitch = rad(P.pitch - par.y * 3.5 + tip.a * 0.45);
    }

    function tick(dt: number) {
      env.time += dt;
      const r = rect();
      fitBuffer(r);
      // the page's scroll speed in the section's px (the section moves up the screen as the page scrolls down)
      const z = r.width / win.w || 1;
      const sv = lastTop == null ? 0 : -(r.top - lastTop) / z / dt;
      lastTop = r.top;
      env.scrollV = damp(env.scrollV, clamp(sv, -6000, 6000), 14, dt);
      // the pointer in world units, with its speed: the hand's alone, so a pointer resting on the page while it scrolls
      // passes through the bunch without ruffling it (only the scroll's own shake moves it then)
      local(r);
      env.px = env.tx;
      env.py = env.ty;
      const hx = client && last ? (client.x - last.x) / z / PX / dt : 0, hy = client && last ? -(client.y - last.y) / z / PX / dt : 0;
      last = client ? { x: client.x, y: client.y } : null;
      env.pvx = damp(env.pvx, clamp(hx, -60, 60), 18, dt);
      env.pvy = damp(env.pvy, clamp(hy, -60, 60), 18, dt);
      // the charms stay inside the canvas and the window: the nearer right edge, in world units on the plane z = 0 (with keys
      // too, where the scroll swings them out toward the phone's own edge)
      if (!lone && at) bunch.setEdge((Math.min(win.x + win.w, win.x + (at.view - r.left) / z) - EDGE - pu) / PX);
      if (lone) talk.scrub(pinShare(art));
      if (talk.step(dt, started && seen)) tex.needsUpdate = true;
      pose(dt);
      beads.begin();
      bunch.frame(dt, env);
      beads.end();
      if (started && !holding) {
        const want = talk.dragging()
          ? "grabbing"
          : client && env.mx > -900 && (bunch.hit(env.px, env.py) || talk.over(client.x, client.y))
            ? "grab"
            : "";
        if (want !== grabCursor) {
          grabCursor = want;
          html.style.cursor = want;
        }
      }
      renderer.render(sc, camera);
    }

    function loop(now: number) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      const dt = clamp((now - lastT) / 1000, 0.001, 0.05);
      lastT = now;
      if (!seen || document.hidden) {
        lastTop = null;
        last = null;
        screen?.hold();
        return;
      }
      tick(dt);
    }

    // ---- input ----------------------------------------------------------------------------------------------------------
    on(window, "resize", () => (at = null), { passive: true });
    on(window, "pointermove", (e) => (client = phone ? null : { x: e.clientX, y: e.clientY }), { passive: true });
    on(document, "pointerleave", () => (client = null));
    on(window, "blur", () => drop());
    on(
      window,
      "pointerdown",
      (e) => {
        if (!running || e.button || phone) return;
        client = { x: e.clientX, y: e.clientY };
        local(rect());
        env.px = env.tx;
        env.py = env.ty;
        if (bunch.grab(env.tx, env.ty)) {
          holding = true;
          e.preventDefault();
          html.style.cursor = "grabbing";
          html.style.userSelect = "none";
          html.style.webkitUserSelect = "none";
        }
      },
      { capture: true },
    );
    function drop() {
      if (!holding) return;
      bunch.release();
      holding = false;
      grabCursor = "";
      html.style.cursor = "";
      html.style.userSelect = "";
      html.style.webkitUserSelect = "";
    }
    on(window, "pointerup", drop);
    if (!phone) talk.attach(on, { enabled: () => running && seen, taken: () => holding });
    on(window, "pointercancel", drop);
    const io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting), { threshold: 0 });
    io.observe(section);
    teardown.push(() => io.disconnect());

    // ---- the first frame, hidden: shaders compiled and textures uploaded before anything shows -------------------------
    fitBuffer(rect());
    pose(1 / 60);
    renderer.compile(sc, camera);
    tick(1 / 60);
    canvas.style.display = "none";

    const stills = () => art.querySelectorAll<HTMLElement>(".kc-phone, .kc-keys");
    function start() {
      if (started || !alive) return;
      started = true;
      canvas.style.display = "block";
      // the first visible frame is the still: rest pose, the still's bands on the screen, the bunch hanging at rest
      env.time = 0;
      par.x = par.y = 0;
      tip.a = tip.v = 0;
      env.scrollV = 0;
      lastTop = null;
      last = null;
      at = null;
      talk.reset(STILL_BANDS);
      bunch.reset();
      tick(1 / 60);
      canvas.style.visibility = "visible";
      canvas.style.transition = `opacity ${FADE}s ease-in-out`;
      requestAnimationFrame(() => {
        if (started) canvas.style.opacity = "1";
      });
      fade = window.setTimeout(() => {
        if (!started) return;
        stills().forEach((el) => (el.style.visibility = "hidden"));
        if (!lone) bunch.kick(NUDGE);
      }, FADE * 1000 + 60);
      running = true;
      lastT = performance.now();
      raf = requestAnimationFrame(loop);
    }
    function stop() {
      running = false;
      started = false;
      cancelAnimationFrame(raf);
      clearTimeout(fade);
      drop();
      if (grabCursor) {
        grabCursor = "";
        html.style.cursor = "";
      }
      canvas.style.transition = "";
      canvas.style.opacity = "0";
      canvas.style.visibility = "hidden";
      canvas.style.display = "none";
      stills().forEach((el) => (el.style.visibility = ""));
      talk.reset(STILL_BANDS);
    }
    teardown.push(stop);

    if (process.env.NODE_ENV !== "production") {
      const w = window as unknown as Record<string, unknown>;
      // for checks in development: where the charms and the screen's corners are, in the section's px
      w.__hero3dDebug = {
        bunch,
        env,
        where: () => Object.fromEntries(bunch.spots().map((c) => [c.name, toPx(new THREE.Vector3(c.x, c.y, c.z)).map((v) => +v.toFixed(1))])),
        screenQuad: () => screenPx().map((p) => p.map((v) => +v.toFixed(2))),
      };
      teardown.push(() => delete w.__hero3dDebug);
    }
    return { ok: true, start, stop, dispose: cleanup };
  }
}
