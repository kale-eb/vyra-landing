"use client";

import { useEffect } from "react";
import { TURN_BOX, TURN_SQUARE, turnFrame } from "./media";
import { chainDip } from "./chain";

// The phone layout's own motion (below 1000 px at load), beside the board's, which plays on the phone's page too since Dec 13
// (client/HomeMotion, motion/home.ts with phone: the headings, the talk, the cards, the charms, the reviews, the dock and the
// calls). Here: the connectors' chains (they drop in, then swing with the scroll and float a little), the rises of what the
// board's motion leaves alone, a charm's own move as it lands and a tap to turn it where the board's motion has not taken
// it (it marks the ones it has .can-act), and the shelf's edge fades. :root.motion-still (Reduce Motion, or #still) keeps
// everything as it is drawn: no rises, no springs, no turns.
const PHONE = "(max-width: 999.98px)";

// Read in page order; whatever is already on the first screen when the page loads stays as it is. (The plans are not drawn
// on a phone since Dec 12; their rises stay for when they come back.)
const RISE = [".pricing-head > *", ".group", ".plan", ".trial", ".rv-more", ".qa h2", ".qa-left > p", ".qa-chip"].join(",");
const CARDS = ".plan";
// The rows you swipe sideways, and how far (px) each fades at an edge that has more past it (home-phone.css .ph-swipe). The
// reviews and the questions are stacked since Dec 12 (Sulan: "having a side scroll feels a bit unintuitive on mobile").
const SWIPE = ".lib-card";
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

    // the connectors' chains dip like smiles (parts.tsx chainDip): each charm hangs from the curve above its middle
    const rails = Array.from(board.querySelectorAll<HTMLElement>(".ph-chain-rail"));
    const dips = () =>
      rails.forEach((rail) => {
        const w = rail.clientWidth || 1;
        rail.querySelectorAll<HTMLElement>(".ph-hang").forEach((h) => {
          h.style.setProperty("--dip", `${chainDip((h.offsetLeft + h.offsetWidth / 2) / w).toFixed(1)}px`);
        });
      });
    if (rails.length) {
      const ro = new ResizeObserver(dips);
      rails.forEach((r) => ro.observe(r));
      offs.push(() => ro.disconnect());
      dips();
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
        // a charm the board's motion has taken pops in and acts on its own
        if (e.target.classList.contains("charm-pic")) {
          if (!e.target.classList.contains("can-act")) act(e.target, 380);
        } else e.target.classList.add("in");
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
    on(board, "click", (e) => {
      const c = (e.target as Element).closest?.(".charm-pic");
      // the board's motion turns its own charms (engine.ts hoverTurn) and makes them act
      if (!(c instanceof HTMLElement) || c.closest("a") || c.classList.contains("can-act")) return;
      spin(c);
    });

    // springs: the connectors swing with the scroll and float a little at rest (since Dec 13 a little more, now that the hero's
    // keychain swings with the scroll too)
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
    const hangs = Array.from(board.querySelectorAll<HTMLElement>(".ph-hang")).map((h, i) => body(h, { k: 26 + i * 2, c: 2.6, g: 0.07, amp: 1.6, max: 9 }));
    group(board.querySelector(".ph-chain"), hangs);
    // the chains drop in one after the other as they come into view, bounce to rest (home-phone.css ph-drop), and every
    // charm is set swinging as its chain lands
    const chain = board.querySelector<HTMLElement>(".ph-chain");
    const railsIn = chain && chain.getBoundingClientRect().top > fold ? rails : [];
    railsIn.forEach((r, i) => {
      r.classList.add("ph-wait");
      r.style.setProperty("--i", String(i));
    });
    if (chain && railsIn.length)
      watch([chain], ([e], io) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        railsIn.forEach((r, i) => {
          r.classList.remove("ph-wait");
          r.classList.add("ph-drop");
          const t = window.setTimeout(() => {
            hangs.filter((b) => r.contains(b.el)).forEach((b, j) => (b.v += (j % 2 ? -1 : 1) * (55 + 12 * ((i + j) % 3))));
            kick();
          }, i * 170 + 300);
          offs.push(() => clearTimeout(t));
        });
      }, { threshold: 0.3, rootMargin: "0px 0px -6% 0px" });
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
