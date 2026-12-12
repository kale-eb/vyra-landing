// The conversation on the hero phone, playing by itself or scrolled by hand (Caleb, 2026-12-09: "a scrolling thing on the
// phone that goes through more of the features, almost like a full conversation"). Left alone it plays message by message,
// holds at the end and rewinds to the top. A wheel, a drag or a swipe over the screen scrolls it (each message comes in as
// it is reached); a few seconds after the last touch it plays on from there. At either end the wheel scrolls the page.
// On a phone nothing on the phone is caught: the page's own scroll plays it (scrub) while the phone's page holds it in the
// window (Caleb, 2026-12-12: "it hijacks your scroll for a little bit"), down the conversation as the page goes down and
// back up as it goes up.
// The phone layout's hero with the keychain (sweep, Sulan 2026-12-12: "can we have the phone screen scroll on it's own? ...
// one sweep that accelerates naturally as it should and then pause a little and then scroll again in sweeps") has the whole
// conversation in and scrolls it by itself the way a thumb does: a flick that speeds up and glides to a stop, a pause to read
// (longer where a reel is playing), the next flick; at the end a longer pause and one smooth glide back to the top.
// Used by the 3D phone (hero.ts) and the flat phone without WebGL (flat.ts).
import type { Screen } from "./screen";
import type { Listen } from "./events";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const damp = (cur: number, target: number, lambda: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-lambda * dt));

/** The bands the hero still's screen already shows (the ask, the reply, the Preview card): the live screen takes over from there. */
export const STILL_BANDS = 3;
const START = 0.12; // s before the first message
const QUICK = 3, QUICK_S = 0.35; // the opening (the ask, the reply, the preview) comes in this fast, one after another
const IDLE = 4.5; // s after the last touch before it plays on by itself
const HOLD = 5; // s at the end before it rewinds
const REWIND = 16; // messages a second, going back to the top
const FLING = 3.2; // how fast a fling slows (1/s)
// the sweeps: a flick's share of its time spent speeding up (the thumb on the glass), then the glide's time constant (both
// shares of the flick's time); how long a flick takes, the pauses after it, and the glide back to the top (s)
const SW_PUSH = 0.16, SW_GLIDE = 0.24;
const SW_NORM = SW_PUSH / 2 + SW_GLIDE * (1 - Math.exp(-(1 - SW_PUSH) / SW_GLIDE));
const SW_FLICK = 1.3, SW_FIRST = 2.2, SW_READ = [1.6, 2.4] as const, SW_REEL = 3.8, SW_END = 2.8, SW_BACK = 1.15, SW_TOP = 1.4;
/** A flick, 0..1 over its time: speeds up while the thumb pushes, then glides to a stop on its own (an exponential slowdown). */
const flick = (u: number) =>
  (u < SW_PUSH ? (u * u) / (2 * SW_PUSH) : SW_PUSH / 2 + SW_GLIDE * (1 - Math.exp(-(u - SW_PUSH) / SW_GLIDE))) / SW_NORM;
/** The glide back to the top (as when the status bar is tapped): eases in and out. */
const glide = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
/**
 * How far the page's scroll has carried the phone layout's pinned phone, 0..1: 0 as its page comes to rest in the window,
 * 1 where the pin lets go. The art box sits in a stage held in the window (position: sticky) inside a taller pin; the pin's
 * travel is what the page scrolls while the stage is held (home-phone.css .hero-art-at, .hero-stage).
 */
export function pinShare(art: HTMLElement) {
  const stage = art.parentElement, pin = stage?.parentElement;
  if (!stage || !pin) return 0;
  const r = pin.getBoundingClientRect(), travel = r.height - stage.offsetHeight;
  return travel > 1 ? clamp(-r.top / travel, 0, 1) : 0;
}

type Point = [number, number];
/** The screen's corners on the page now, in client px (TL, TR, BR, BL), or null while it is not shown. */
export type Quad = () => Point[] | null;
export type Talk = ReturnType<typeof makeTalk>;

export function makeTalk(screen: Screen, quad: Quad) {
  const { meta } = screen, bands = meta.bands, n = bands.length;
  const max = screen.scrollFor(n), view = meta.composer.y - 10 - meta.viewport.y;
  // how long a message stays the newest: a line a beat, a card longer, a reel long enough to play
  const dwell = (i: number) => {
    const b = bands[i];
    if (i < QUICK - 1) return QUICK_S;
    if (b.video) return 5.2;
    if (b.kind === "steps") return 0.75;
    if (b.role === "card") return 2.6;
    return clamp(0.9 + (b.y1 - b.y0) / 160, 1.1, 2.6);
  };
  let cursor = 0, target = 0, chat = 0, want = 0, timer = START, user = false, idle = 0, vel = 0, rewinding = false;
  let drag: { y: number; t: number; k: number } | null = null;
  let follow: number | null = null;
  const opening = screen.scrollFor(STILL_BANDS);
  const inView = (s: number) => {
    let k = 0;
    while (k < n && bands[k].y0 < s + view - 24) k++;
    return k;
  };

  // ---- the sweeps (sweep(true)): every message in, the view moved by flicks ---------------------------------------------
  let sweeping = false, rest = SW_FIRST, flight: { from: number; to: number; t: number; dur: number; back: boolean } | null = null;
  const home = () => screen.scrollFor(STILL_BANDS);
  // the reels' tops and feet in the conversation (each is shorter than the window; its card is not)
  const reels = bands.flatMap((b) => (b.video ? [[b.video.rect[1], b.video.rect[1] + b.video.rect[3]] as const] : []));
  const whole = (s: number, t: number, f: number) => t >= s - 8 && f <= s + view + 8;
  // how long to rest at a place: longer where a whole reel is in view (it starts half a second after it is seen)
  const restAt = (s: number) =>
    reels.some(([t, f]) => whole(s, t, f)) ? SW_REEL : SW_READ[0] + Math.random() * (SW_READ[1] - SW_READ[0]);
  function sweepStep(dt: number) {
    cursor = target = n;
    if (flight) {
      flight.t += dt;
      const u = Math.min(1, flight.t / flight.dur);
      chat = want = flight.from + (flight.to - flight.from) * (flight.back ? glide(u) : flick(u));
      if (u >= 1) {
        rest = flight.back ? Math.max(SW_TOP, restAt(want)) : want >= max - 1 ? SW_END : restAt(want);
        flight = null;
      }
      return;
    }
    rest -= dt;
    if (rest > 0) return;
    if (want >= max - 1) {
      flight = { from: want, to: home(), t: 0, dur: SW_BACK, back: true };
      return;
    }
    // a flick of about two thirds of the window, never leaving a sliver for the next one
    let to = Math.min(max, want + view * (0.56 + Math.random() * 0.22));
    // a flick that would leave a new reel cut off stops where the whole of it shows (a thumb stops for a video), or, when
    // that is too far for one flick, short of it, so the next one brings it in whole
    for (const [t, f] of reels) {
      if (whole(want, t, f) || t >= to + view || f <= to || whole(to, t, f)) continue;
      let fit = clamp(to, f + 16 - view, t - 16);
      if (fit - want > view * 1.05) fit = Math.max(want + view * 0.4, t - view - 8);
      if (fit > want + view * 0.3) to = Math.min(max, fit);
    }
    if (max - to < view * 0.3) to = max;
    flight = { from: want, to, t: 0, dur: SW_FLICK * (0.85 + (0.3 * (to - want)) / view), back: false };
  }

  /** Advances the conversation; true when the screen's canvas changed. live: the phone is on screen. */
  function step(dt: number, live: boolean) {
    if (sweeping) {
      sweepStep(dt);
      return screen.draw(cursor, chat, dt, live);
    }
    if (follow !== null) {
      want = opening + (max - opening) * follow;
      target = Math.max(STILL_BANDS, inView(want));
      cursor = damp(cursor, target, 7.5, dt);
      chat = damp(chat, want, 9, dt);
    } else if (user) {
      if (!drag && Math.abs(vel) > 1) {
        want = clamp(want + vel * dt, 0, max);
        vel *= Math.exp(-FLING * dt);
        if (want === 0 || want === max) vel = 0;
      }
      target = Math.max(target, inView(want));
      if (!drag && Math.abs(vel) <= 1) idle += dt;
      if (idle > IDLE) {
        user = false;
        target = Math.ceil(target);
        timer = target >= n ? HOLD : 1.2;
      }
      cursor = damp(cursor, target, 7.5, dt);
      chat = damp(chat, want, 18, dt);
    } else if (rewinding) {
      target = cursor = Math.max(0, cursor - REWIND * dt);
      chat = want = screen.scrollFor(cursor);
      if (cursor <= 0) {
        rewinding = false;
        timer = START + 0.3;
      }
    } else {
      timer -= dt;
      if (timer <= 0) {
        if (target < n) {
          target = Math.floor(target) + 1;
          timer = dwell(target - 1);
        } else rewinding = true;
      }
      if (target >= n && timer > HOLD) timer = HOLD;
      cursor = damp(cursor, target, 7.5, dt);
      want = screen.scrollFor(cursor);
      chat = damp(chat, want, 11, dt);
    }
    return screen.draw(cursor, chat, dt, live);
  }

  // ---- input ----------------------------------------------------------------------------------------------------------
  const cross = (a: Point, b: Point, x: number, y: number) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]);
  function over(x: number, y: number) {
    const q = quad();
    if (!q) return false;
    let pos = 0, neg = 0;
    for (let i = 0; i < 4; i++) {
      const c = cross(q[i], q[(i + 1) % 4], x, y);
      if (c > 0) pos++;
      else if (c < 0) neg++;
    }
    return !(pos && neg);
  }
  // screen points per client px, down the screen
  function scale() {
    const q = quad();
    if (!q) return 1;
    const h = (Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]) + Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) / 2;
    return meta.height / (h || 1);
  }
  function hand() {
    if (!user) {
      user = true;
      want = chat;
      rewinding = false;
      target = Math.max(target, Math.round(cursor));
    }
    idle = 0;
  }
  const can = (dy: number) => (dy > 0 ? want < max - 0.5 : want > 0.5);
  function by(dy: number) {
    hand();
    want = clamp(want + dy, 0, max);
  }
  function press(y: number, t: number) {
    hand();
    vel = 0;
    drag = { y, t, k: scale() };
  }
  function move(y: number, t: number) {
    if (!drag) return;
    const dy = (drag.y - y) * drag.k, dt = Math.max(0.001, (t - drag.t) / 1000);
    by(dy);
    vel = damp(vel, clamp(dy / dt, -5000, 5000), 25, dt);
    drag.y = y;
    drag.t = t;
  }
  function release(t: number) {
    if (!drag) return;
    if (t - drag.t > 90) vel = 0;
    drag = null;
    idle = 0;
  }

  /** The wheel, drag and swipe over the screen. enabled: the screen is live; taken: a charm is held. */
  function attach(on: Listen, { enabled = () => true, taken = () => false }: { enabled?: () => boolean; taken?: () => boolean } = {}) {
    const html = document.documentElement;
    on(
      window,
      "wheel",
      (e) => {
        if (!enabled() || e.ctrlKey || !over(e.clientX, e.clientY)) return;
        const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 600 : 1);
        if (Math.abs(dy) < Math.abs(e.deltaX) || !can(dy)) return;
        e.preventDefault();
        vel = 0;
        by(dy);
      },
      { passive: false },
    );
    on(window, "pointerdown", (e) => {
      if (e.pointerType === "touch" || e.button || e.defaultPrevented || !enabled() || taken() || !over(e.clientX, e.clientY)) return;
      e.preventDefault();
      press(e.clientY, e.timeStamp);
      html.style.userSelect = "none";
    });
    on(
      window,
      "pointermove",
      (e) => {
        if (drag && e.pointerType !== "touch") move(e.clientY, e.timeStamp);
      },
      { passive: true },
    );
    const up = (e: PointerEvent) => {
      if (drag && e.pointerType !== "touch") {
        release(e.timeStamp);
        html.style.userSelect = "";
      }
    };
    on(window, "pointerup", up);
    on(window, "pointercancel", up);
    on(
      window,
      "touchstart",
      (e) => {
        const t = e.touches[0];
        if (e.touches.length !== 1 || !enabled() || !over(t.clientX, t.clientY)) {
          drag = null;
          return;
        }
        press(t.clientY, e.timeStamp);
      },
      { passive: true },
    );
    on(
      window,
      "touchmove",
      (e) => {
        if (!drag || e.touches.length !== 1) return;
        const t = e.touches[0], dy = (drag.y - t.clientY) * drag.k;
        if (!can(dy)) return;
        if (e.cancelable) e.preventDefault();
        move(t.clientY, e.timeStamp);
      },
      { passive: false },
    );
    on(window, "touchend", (e) => release(e.timeStamp), { passive: true });
    on(window, "touchcancel", (e) => release(e.timeStamp), { passive: true });
  }

  /** The page's scroll plays the conversation (share: pinShare), or null to let it play by itself again. */
  function scrub(share: number | null) {
    follow = share === null ? null : clamp(share, 0, 1);
  }

  /** The conversation scrolls by itself in a thumb's flicks (the phone layout's hero with the keychain), or plays as before. */
  function sweep(on: boolean) {
    sweeping = on;
    flight = null;
    rest = SW_FIRST;
  }

  /** Back to `from` bands in, scrolled to them, playing on by itself from there. */
  function reset(from = 0) {
    cursor = target = from;
    chat = want = screen.scrollFor(from);
    timer = from > 0 ? dwell(from - 1) : START;
    user = false;
    idle = 0;
    vel = 0;
    rewinding = false;
    if (drag) document.documentElement.style.userSelect = "";
    drag = null;
    flight = null;
    rest = SW_FIRST;
    screen.reset();
  }
  return { step, over, attach, reset, scrub, sweep, dragging: () => !!drag };
}
