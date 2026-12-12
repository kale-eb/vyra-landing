"use client";

import { useEffect, useRef } from "react";
import HomeImg from "../HomeImg";
import { hasWebGL } from "../hero3d/webgl";
import { liftKeys, type KeysLift } from "../phone/keysLift";
import { HOME_MEDIA_SETS, homeMedia } from "@/lib/home-media";

/** The board's layout from this width up; below it the phone layout draws the art box at the phone's width. */
const WIDE = "(min-width: 1000px)";
/** How long the 3D scene may take (its chunk, models, screen) before the still's own motion takes over instead. */
const RACE_MS = 9000;
/** What wakes the phone layout's scene: the visitor's first scroll or touch once the page has loaded. */
const FIRST = ["scroll", "touchstart", "pointerdown", "keydown"] as const;
/** The phone layout's pictures: the art box spans the phone's width (560 px from the tablet tier up). */
const NARROW_SIZES = "(min-width: 640px) 560px, 100vw";
/** From the live scene's start until its canvas has faded in over the still (hero.ts FADE, and a frame). */
const SHOWN_MS = 420;

type Live = { start(): void; stop(): void; dispose(): void; attach?(on: boolean): void };

/**
 * The hero's phone and keychain: the Blender still's two layers, server-rendered (the LCP picture and the picture without
 * JavaScript). On the board, once the page has loaded and gone idle with motion on, the live three.js scene (hero3d/hero,
 * its own chunk) takes over from the still where WebGL runs. In the phone layout (Caleb, 2026-12-11: "it should still have
 * that phone 3D model") the same scene takes over at the visitor's first scroll or touch, so a page nobody touches never
 * pays for it, and there the page's scroll plays the conversation without anything being caught. Without WebGL the
 * keychain swings and the still phone's screen plays the conversation (hero3d/fallback, no three.js). Crossing between the
 * layouts (a tablet turned) lets the live one go and builds the other's.
 * The phone layout's keychain is the first screen's (phone/HeroKeys, moved by phone/keysLift): it comes to the phone as the
 * page scrolls, and where they meet the live scene hangs its own keychain on the phone in its place.
 */
export default function HeroArt() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const art = ref.current;
    const section = art?.closest<HTMLElement>(".vs-hero");
    if (!art || !section || !document.documentElement.classList.contains("motion-live")) return;
    const wide = window.matchMedia(WIDE);
    const gone = new AbortController();
    const base = homeMedia(HOME_MEDIA_SETS.hero3d);
    let live: Live | null = null, run = 0, loaded = false, armed = false, idle = 0, timer = 0;
    let lift: KeysLift | null = null, shown = false, shownT = 0;

    // the first screen's keychain hangs on the phone once they meet: the live scene's own takes over there (at rest, where
    // that one stopped) and it fades out over it; scrolled back up it shows again and the scene's comes off
    const sync = () => {
      const on = !!lift?.attached();
      if (!live?.attach || !shown) return lift?.cover(false);
      if (on) {
        live.attach(true);
        lift?.cover(true);
      } else {
        lift?.cover(false);
        live.attach(false);
      }
    };
    const keys = () => {
      lift?.dispose();
      lift = wide.matches ? null : liftKeys({ section, art, onAttach: sync });
    };

    const boot = async () => {
      disarm();
      const id = ++run, phone = !wide.matches;
      const current = () => id === run && !gone.signal.aborted;
      const take = (h: Live) => {
        if (!current()) return h.dispose();
        live = h;
        h.start();
        if (!h.attach) return lift?.loose(true);
        shownT = window.setTimeout(() => {
          shown = true;
          sync();
        }, SHOWN_MS);
      };
      const fallback = () =>
        import("../hero3d/fallback")
          .then((m) => take(m.mountFallback({ art, base, signal: gone.signal, phone })))
          .catch((e) => console.warn("hero: the still's motion did not load", e));

      if (!hasWebGL()) return fallback();
      const race = new AbortController();
      const end = () => race.abort();
      gone.signal.addEventListener("abort", end);
      const t = window.setTimeout(end, RACE_MS);
      const ended = new Promise<null>((res) => race.signal.addEventListener("abort", () => res(null), { once: true }));
      const h = await Promise.race([
        import("../hero3d/hero").then((m) => m.mountHero({ section, art, look: "candy", base, signal: race.signal, phone })),
        ended,
      ]).catch((e) => {
        console.warn("hero: the 3D scene did not load", e);
        return null;
      });
      clearTimeout(t);
      gone.signal.removeEventListener("abort", end);
      if (h?.ok) return take(h);
      if (current()) return fallback();
    };

    // the phone layout's scene waits for the visitor, and only while the hero is near enough to be seen
    const wake = () => {
      const r = art.getBoundingClientRect();
      if (r.bottom > -innerHeight && r.top < innerHeight * 2) boot();
    };
    function arm() {
      if (armed) return;
      armed = true;
      FIRST.forEach((type) => window.addEventListener(type, wake, { passive: true }));
    }
    function disarm() {
      if (!armed) return;
      armed = false;
      FIRST.forEach((type) => window.removeEventListener(type, wake));
    }
    const begin = () => (wide.matches ? boot() : arm());

    const onLayout = () => {
      run++;
      live?.dispose();
      live = null;
      shown = false;
      clearTimeout(shownT);
      disarm();
      keys();
      if (loaded) begin();
    };
    const ready = () => {
      loaded = true;
      begin();
    };
    const afterLoad = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(ready, { timeout: 2000 });
      else timer = window.setTimeout(ready, 200);
    };
    wide.addEventListener("change", onLayout);
    keys();
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      wide.removeEventListener("change", onLayout);
      disarm();
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      clearTimeout(shownT);
      run++;
      gone.abort();
      live?.dispose();
      live = null;
      lift?.dispose();
      lift = null;
    };
  }, []);

  return (
    <div
      ref={ref}
      id="hero-art"
      className="keychain"
      role="img"
      aria-label="Vyra’s chat on an iPhone, with a keychain of six candy charms"
      data-keys="259.6,68.1,609.1,604.7"
    >
      <HomeImg k="hero-phone-candy" w={618} h={626} className="kc-phone" priority wide narrow={NARROW_SIZES} />
      <div className="kc-keys">
        <HomeImg k="hero-keys-candy" w={618} h={626} priority wide />
      </div>
    </div>
  );
}
