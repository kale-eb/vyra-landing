"use client";

import { useEffect } from "react";
import { TURN_BOX, TURN_SQUARE, turnFrame } from "./media";

// The phone layout's motion (below 1000 px at load; the board's engine takes the other side). One IntersectionObserver for
// the rises and the charms' landings, one spring loop for the hanging things, a tap to turn a charm. :root.motion-still
// (Reduce Motion, or #still) keeps everything as it is drawn: no rises, no springs, no turns.
const PHONE = "(max-width: 999.98px)";

// Read in page order; whatever is already on the first screen when the page loads stays as it is.
const RISE = [
  ".vs-talk h2", ".exchange .you", ".exchange .vyra", ".vs-talk .cta-row",
  ".job-words h2", ".job-words > p", ".job-card", ".lib-head h2", ".lib-head > p", ".lib-card", ".vs-library .cta-row",
  ".apps-head > *", ".ph-chain", ".pricing-head > *", ".group", ".plan", ".trial", ".rv-top > *", ".rv-board",
  ".vs-reviews .cta-row", ".qa h2", ".qa-left > p", ".qa-window", ".qa-chips", ".the-call h2", ".dock", ".the-call .cta-row",
].join(",");
const CARDS = ".job-card, .lib-card, .plan, .rv-board, .qa-window, .dock";
// The rows you swipe sideways, and how far (px) each fades at an edge that has more past it (home-phone.css .ph-swipe).
const SWIPE = ".qa-chips, .rv-board, .lib-card";
const FADE_L = 36, FADE_R = 44;

type Body = { el: HTMLElement; a: number; v: number; k: number; c: number; g: number; amp: number; ph: number; max: number; on: boolean };

export default function PhoneMotion() {
  useEffect(() => {
    if (!window.matchMedia(PHONE).matches) return;
    const board = document.querySelector<HTMLElement>(".vh-board");
    if (!board) return;
    const still = document.documentElement.classList.contains("motion-still");
    const offs: (() => void)[] = [];
    const on = (t: EventTarget, type: string, f: EventListener, o?: AddEventListenerOptions) => {
      t.addEventListener(type, f, o);
      offs.push(() => t.removeEventListener(type, f, o));
    };
    const watch = (els: Element[], f: IntersectionObserverCallback, o?: IntersectionObserverInit) => {
      const io = new IntersectionObserver(f, o);
      els.forEach((el) => io.observe(el));
      offs.push(() => io.disconnect());
      return io;
    };

    // the library shelf opens on its middle
    const shelf = board.querySelector<HTMLElement>(".lib-card");
    if (shelf) shelf.scrollLeft = (shelf.scrollWidth - shelf.clientWidth) / 2;

    // a carousel's dots follow the card at its start
    board.querySelectorAll<HTMLElement>("[data-dots-for]").forEach((dots) => {
      const rail = board.querySelector<HTMLElement>(dots.dataset.dotsFor ?? "");
      const items = rail ? Array.from(rail.querySelectorAll<HTMLElement>(".rv")) : [];
      if (!rail || items.length < 2) return;
      const ds = Array.from(dots.children);
      const set = () => {
        const step = items[1].offsetLeft - items[0].offsetLeft || 1;
        const end = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
        const i = end ? ds.length - 1 : Math.min(ds.length - 1, Math.round(rail.scrollLeft / step));
        ds.forEach((d, j) => d.classList.toggle("on", j === i));
      };
      on(rail, "scroll", set, { passive: true });
      set();
    });

    // a sideways row fades at an edge with more past it (Caleb, 2026-12-12: "make it obvious that there's more to the
    // right"), the fade as wide as what is left that way up to its full width, so it comes and goes with the swipe
    board.querySelectorAll<HTMLElement>(SWIPE).forEach((row) => {
      row.classList.add("ph-swipe");
      const set = () => {
        const max = row.scrollWidth - row.clientWidth, x = row.scrollLeft;
        row.style.setProperty("--fade-l", `${max > 2 ? Math.round(Math.min(FADE_L, Math.max(0, x))) : 0}px`);
        row.style.setProperty("--fade-r", `${max > 2 ? Math.round(Math.min(FADE_R, Math.max(0, max - x))) : 0}px`);
      };
      on(row, "scroll", set, { passive: true });
      const ro = new ResizeObserver(set);
      ro.observe(row);
      offs.push(() => ro.disconnect());
      set();
    });

    // page 2's arrow (Caleb, 2026-12-12: "an arrow at the bottom just to indicate theres more down there, and if the user
    // clicks the arrow at the bottom it auto scrolls to the next thing"): shown while the phone's page holds the window, gone
    // once it lets go. A tap carries the page through the rest of the hold, the chat playing on the way, to "You talk to it"
    // under the pill; a touch, a wheel or a key on the way hands the page back. With motion still it goes there at once. Each
    // step is an instant scroll (the site's html is scroll-behavior: smooth, which would ease every step on its own).
    const next = board.querySelector<HTMLElement>(".ph-next");
    const hold = next?.closest<HTMLElement>(".hero-art-at");
    const head = board.querySelector<HTMLElement>(".vs-talk .talk-head") ?? board.querySelector<HTMLElement>(".vs-talk");
    if (next && hold && head) {
      let tick = 0, run = 0;
      const plain = (on: boolean) => void (document.documentElement.style.scrollBehavior = on ? "auto" : "");
      const show = () => {
        tick = 0;
        const r = hold.getBoundingClientRect(), h = window.innerHeight;
        next.classList.toggle("on", r.top <= h * 0.35 && r.bottom > (still ? h * 0.65 : h + 24));
      };
      const stop = () => {
        cancelAnimationFrame(run);
        run = 0;
        plain(false);
      };
      on(window, "scroll", () => void (tick ||= requestAnimationFrame(show)), { passive: true });
      on(window, "resize", show);
      offs.push(() => cancelAnimationFrame(tick), stop);
      for (const type of ["touchstart", "wheel", "keydown"])
        on(window, type, (e) => void ((e.target as Element | null)?.closest?.(".ph-next") || stop()), { passive: true });
      on(next, "click", () => {
        const top = parseFloat(getComputedStyle(hold.closest(".vs-hero") ?? head).getPropertyValue("--top")) || 84;
        const to = Math.round(head.getBoundingClientRect().top + window.scrollY - top);
        stop();
        plain(true);
        if (still) return void (window.scrollTo(0, to), plain(false));
        const from = window.scrollY, d = to - from, ms = Math.min(3200, Math.max(900, Math.abs(d) / 1.1)), t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min(1, Math.max(0, (t - t0) / ms));
          window.scrollTo(0, Math.round(from + d * (0.5 - Math.cos(Math.PI * k) / 2)));
          if (k < 1) run = requestAnimationFrame(step);
          else stop();
        };
        run = requestAnimationFrame(step);
      });
      show();
    }

    if (still) return () => offs.forEach((f) => f());

    // rises: each block comes up on a spring as it enters; a charm does its own thing when it lands
    const fold = window.innerHeight;
    const act = (c: Element, delay = 0) =>
      window.setTimeout(() => {
        c.classList.remove("ph-act");
        void (c as HTMLElement).offsetWidth;
        c.classList.add("ph-act");
      }, delay);
    const risers = Array.from(board.querySelectorAll<HTMLElement>(RISE)).filter((el) => el.getBoundingClientRect().top > fold);
    risers.forEach((el) => el.classList.add("ph-r", ...(el.matches(CARDS) ? ["ph-card"] : [])));
    const charms = Array.from(board.querySelectorAll<HTMLElement>(".charm-pic"));
    watch([...risers, ...charms], (es, io) =>
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        if (e.target.classList.contains("charm-pic")) act(e.target, 380);
        else e.target.classList.add("in");
      }), { rootMargin: "0px 0px -6% 0px" });
    on(board, "animationend", (e) => {
      const t = e.target as Element;
      t.closest?.(".ph-act")?.classList.remove("ph-act");
      if ((e as AnimationEvent).animationName === "ph-hop") t.classList?.remove("ph-hop");
    });

    // tap a charm: its 24-frame turntable laid over the still (the tile, which has none, catches the light)
    const cache = new Map<string, HTMLImageElement[]>();
    const frames = (n: string) => {
      let fs = cache.get(n);
      if (!fs) {
        fs = Array.from({ length: 24 }, (_, i) => {
          const im = new Image();
          im.decoding = "async";
          im.src = turnFrame(n, i);
          return im;
        });
        cache.set(n, fs);
      }
      return fs;
    };
    const spin = (c: HTMLElement) => {
      const img = c.querySelector<HTMLImageElement>("img[data-charm]");
      const kind = img?.dataset.charm ?? "";
      const info = TURN_BOX[kind];
      if (!img || !info) return void act(c);
      if (c.dataset.spin) return;
      c.dataset.spin = "1";
      const fs = frames(kind);
      let ov = c.querySelector<HTMLImageElement>("img.ph-turn");
      if (!ov) {
        ov = document.createElement("img");
        ov.className = "ph-turn";
        ov.alt = "";
        ov.setAttribute("aria-hidden", "true");
        c.appendChild(ov);
      }
      const dw = img.offsetWidth, dh = img.offsetHeight;
      const k = Math.min(dw / info.w, dh / info.h), pw = info.w * k, ph = info.h * k, s = pw / info.box[2], size = TURN_SQUARE * s;
      Object.assign(ov.style, {
        left: `${img.offsetLeft + (dw - pw) / 2 - info.box[0] * s}px`,
        top: `${img.offsetTop + (dh - ph) / 2 - info.box[1] * s}px`,
        width: `${size}px`,
        height: `${size}px`,
      });
      const o = ov;
      Promise.all(fs.map((f) => f.decode().catch(() => {}))).then(() => {
        o.src = fs[0].src;
        o.style.display = "block";
        img.style.visibility = "hidden";
        c.classList.add("ph-hop");
        const t0 = performance.now();
        const step = (t: number) => {
          const f = Math.floor((t - t0) / 38);
          if (f < 24) {
            o.src = fs[f].src;
            requestAnimationFrame(step);
          } else {
            o.style.display = "none";
            img.style.visibility = "";
            c.classList.remove("ph-hop");
            delete c.dataset.spin;
          }
        };
        requestAnimationFrame(step);
      });
    };
    // the first page's floating charms only bounce (and do their own move)
    const hop = (c: HTMLElement) => {
      c.classList.remove("ph-hop");
      void c.offsetWidth;
      c.classList.add("ph-hop");
      act(c);
    };
    on(board, "click", (e) => {
      const c = (e.target as Element).closest?.(".charm-pic");
      if (!(c instanceof HTMLElement) || c.closest("a")) return;
      if (c.closest(".ph-floats")) hop(c);
      else spin(c);
    });

    // springs: the connectors swing with the scroll and float a little at rest
    const bodies: Body[] = [];
    const body = (el: HTMLElement, o: Partial<Body>) => {
      const b: Body = { el, a: 0, v: 0, k: 26, c: 3, g: 0.06, amp: 1.2, ph: Math.random() * 6, max: 16, on: false, ...o };
      bodies.push(b);
      return b;
    };
    let raf = 0, last = 0, lastY = window.scrollY;
    const loop = (t: number) => {
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      let any = false;
      for (const b of bodies) {
        if (!b.on) continue;
        any = true;
        const f = -b.k * (b.a - b.amp * Math.sin((t / 1000) * 1.1 + b.ph)) - b.c * b.v;
        b.v += f * dt;
        b.a = Math.max(-b.max, Math.min(b.max, b.a + b.v * dt));
        b.el.style.transform = `rotate(${b.a.toFixed(2)}deg)`;
      }
      raf = any ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    offs.push(() => cancelAnimationFrame(raf));
    const group = (host: Element | null, list: Body[]) => {
      if (!host || !list.length) return;
      watch([host], ([e]) => {
        list.forEach((b) => (b.on = e.isIntersecting));
        if (e.isIntersecting) kick();
      });
    };
    const hangs = Array.from(board.querySelectorAll<HTMLElement>(".ph-hang")).map((h, i) => body(h, { k: 26 + i * 2, c: 2.8, g: 0.05, amp: 1.6, max: 5 }));
    group(board.querySelector(".ph-chain"), hangs);
    on(window, "scroll", () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      for (const b of bodies) if (b.on) b.v += Math.max(-60, Math.min(60, -dy * b.g * 10));
      kick();
    }, { passive: true });
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
