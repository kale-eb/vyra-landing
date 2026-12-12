// The conversation on the hero phone, playing by itself or scrolled by hand (Caleb, 2026-12-09: "a scrolling thing on the
// phone that goes through more of the features, almost like a full conversation"). Left alone it plays message by message,
// holds at the end and rewinds to the top. A wheel, a drag or a swipe over the screen scrolls it (each message comes in as
// it is reached); a few seconds after the last touch it plays on from there. At either end the wheel scrolls the page.
// On a phone (Caleb, 2026-12-11: the 3D phone back in the phone layout, never taking the page's scroll) nothing is caught:
// the page's own scroll plays it (scrub), down the conversation as the page goes down and back up as it goes up.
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
/** The phone layout's fixed bar at the top of the window (its foot, in client px): the phone leaves the view under it. */
const BAR = 84;

/**
 * How far the page's scroll has carried the phone layout's phone, 0..1, from where its box (client px) is in the window:
 * 0 while it comes up into the window (half of it showing), 1 once it has gone up under the top bar but for its lower
 * quarter, where the newest message sits. The phone starts under the first screen (phone/HeroKeys), so this reads where
 * it is, not how far the page has scrolled.
 */
export function scrollShare(top: number, height: number) {
  const from = window.innerHeight - height * 0.5, to = BAR - height * 0.75;
  return clamp((from - top) / Math.max(1, from - to), 0, 1);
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

  /** Advances the conversation; true when the screen's canvas changed. live: the phone is on screen. */
  function step(dt: number, live: boolean) {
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

  /** The page's scroll plays the conversation (share: scrollShare), or null to let it play by itself again. */
  function scrub(share: number | null) {
    follow = share === null ? null : clamp(share, 0, 1);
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
    screen.reset();
  }
  return { step, over, attach, reset, scrub, dragging: () => !!drag };
}
