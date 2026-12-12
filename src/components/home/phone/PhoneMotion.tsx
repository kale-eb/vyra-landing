"use client";

import { useEffect } from "react";
import { TURN_BOX, TURN_SQUARE, turnFrame } from "./media";

// The phone layout's motion (below 1000 px at load; the board's engine takes the other side). One IntersectionObserver for
// the rises and the charms' landings, one spring loop for the hanging things, a tap to turn a charm. :root.motion-still
// (Reduce Motion, or #still) keeps everything as it is drawn: no rises, no springs, no turns, and the reel shows its poster.
const PHONE = "(max-width: 999.98px)";

// Read in page order; whatever is already on the first screen when the page loads stays as it is.
const RISE = [
  ".ph-thread > *", ".vs-talk h2", ".exchange .you", ".exchange .vyra", ".vs-talk .cta-row",
  ".job-words h2", ".job-words > p", ".job-card", ".lib-head h2", ".lib-head > p", ".lib-card", ".vs-library .cta-row",
  ".apps-head > *", ".ph-chain", ".pricing-head > *", ".group", ".plan", ".trial", ".rv-top > *", ".rv-board",
  ".vs-reviews .cta-row", ".qa h2", ".qa-left > p", ".qa-window", ".qa-chips", ".the-call h2", ".dock", ".the-call .cta-row",
].join(",");
const CARDS = ".job-card, .lib-card, .plan, .rv-board, .qa-window, .dock";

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

    // the chat bar: a tap anywhere on it is a tap on its plate; it shows once the hero's buttons are gone, until the closing
    const bar = document.querySelector<HTMLElement>("[data-ph-bar]");
    const from = board.querySelector(".hero-copy .cta-row");
    if (bar && from) {
      const plate = bar.querySelector<HTMLAnchorElement>("a.plate");
      on(bar, "click", (e) => {
        if (plate && !(e.target as Element).closest("a")) plate.click();
      });
      let past = false;
      const near = new Set<Element>();
      const set = () => bar.classList.toggle("show", past && near.size === 0);
      watch([from], ([e]) => {
        past = !e.isIntersecting && e.boundingClientRect.top < 0;
        set();
      });
      watch(Array.from(board.querySelectorAll("#get, .foot")), (es) => {
        es.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
        set();
      });
    }

    // the hero's reel plays only while it is on screen, and not before the page has loaded (its poster is the first paint)
    if (!still) {
      let idle = 0;
      const reels = () =>
        watch(Array.from(board.querySelectorAll("video[data-ph-auto]")), (es) =>
          es.forEach((e) => {
            const v = e.target as HTMLVideoElement;
            if (e.isIntersecting) v.play().catch(() => {});
            else v.pause();
          }), { threshold: 0.25 });
      const later = () => (idle = window.setTimeout(reels, 800));
      if (document.readyState === "complete") later();
      else on(window, "load", later);
      offs.push(() => window.clearTimeout(idle));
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
    on(board, "animationend", (e) => (e.target as Element).closest?.(".ph-act")?.classList.remove("ph-act"));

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
    on(board, "click", (e) => {
      const c = (e.target as Element).closest?.(".charm-pic");
      if (c instanceof HTMLElement && !c.closest("a")) spin(c);
    });

    // springs: the keychain and the connectors swing with the scroll (and the chain with a swipe), and float a little at rest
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
    const keys = board.querySelector<HTMLElement>(".ph-keys");
    if (keys) group(board.querySelector(".vs-hero"), [body(keys, { k: 18, c: 2.2, g: 0.05, amp: 1.6 })]);
    const rail = board.querySelector<HTMLElement>(".ph-chain-rail");
    const hangs = Array.from(board.querySelectorAll<HTMLElement>(".ph-hang")).map((h, i) => body(h, { k: 26 + i * 2, c: 2.8, g: 0.08, amp: 2.2 }));
    group(rail, hangs);
    on(window, "scroll", () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      for (const b of bodies) if (b.on) b.v += Math.max(-60, Math.min(60, -dy * b.g * 10));
      kick();
    }, { passive: true });
    if (rail) {
      let lx = rail.scrollLeft;
      on(rail, "scroll", () => {
        const dx = rail.scrollLeft - lx;
        lx = rail.scrollLeft;
        for (const b of hangs) b.v += Math.max(-40, Math.min(40, -dx * 0.5));
        kick();
      }, { passive: true });
    }
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
