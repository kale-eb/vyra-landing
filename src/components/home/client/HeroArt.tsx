"use client";

import { useEffect, useRef } from "react";
import HomeImg from "../HomeImg";
import { hasWebGL } from "../hero3d/webgl";
import { HOME_MEDIA_SETS, homeMedia } from "@/lib/home-media";

/** The board's layout from this width up; below it the phone layout draws the art box at the phone's width. */
const WIDE = "(min-width: 1000px)";
/** How long the 3D scene may take (its chunk, models, screen) before the still's own motion takes over instead. */
const RACE_MS = 9000;
/** The phone layout's pictures: the art box is nine tenths of the column (home-phone.css), 84% of a phone's window at its 0.88. */
const NARROW_SIZES = "(min-width: 640px) 680px, 84vw";

type Live = { start(): void; stop(): void; dispose(): void };

/**
 * The hero's phone and keychain: the Blender still's two layers, server-rendered (the LCP picture and the picture without
 * JavaScript). On the board, once the page has loaded and gone idle with motion on, the live three.js scene (hero3d/hero,
 * its own chunk) takes over from the still where WebGL runs. In the phone layout (Caleb, 2026-12-11: "it should still have
 * that phone 3D model") the same scene takes over at the visitor's first scroll or touch, so a page nobody touches never
 * pays for it, and there the page's scroll plays the conversation without anything being caught. Without WebGL the
 * keychain swings and the still phone's screen plays the conversation (hero3d/fallback, no three.js). Crossing between the
 * layouts (a tablet turned) lets the live one go and builds the other's.
 * The phone layout's hero (Sulan, 2026-12-12, round 1 option 2: "i think i like 2 the most"): the board's own shot, the
 * leaning phone with its keychain, at the column's width above the words, its screen scrolling by itself in a thumb's flicks
 * ("one sweep that accelerates naturally ... and then pause a little and then scroll again in sweeps"): mountHero and
 * mountFallback with keys. It is on the first screen, so its scene wakes once the page has loaded and gone idle, as on the
 * board.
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
    let live: Live | null = null, run = 0, loaded = false, idle = 0, timer = 0;

    const boot = async () => {
      const id = ++run, phone = !wide.matches;
      const current = () => id === run && !gone.signal.aborted;
      const take = (h: Live) => {
        if (!current()) return h.dispose();
        live = h;
        h.start();
      };
      const fallback = () =>
        import("../hero3d/fallback")
          .then((m) => take(m.mountFallback({ art, base, signal: gone.signal, phone, keys: phone })))
          .catch((e) => console.warn("hero: the still's motion did not load", e));

      if (!hasWebGL()) return fallback();
      const race = new AbortController();
      const end = () => race.abort();
      gone.signal.addEventListener("abort", end);
      const t = window.setTimeout(end, RACE_MS);
      const ended = new Promise<null>((res) => race.signal.addEventListener("abort", () => res(null), { once: true }));
      const h = await Promise.race([
        import("../hero3d/hero").then((m) => m.mountHero({ section, art, look: "candy", base, signal: race.signal, phone, keys: phone })),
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

    const begin = () => boot();

    const onLayout = () => {
      run++;
      live?.dispose();
      live = null;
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
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      wide.removeEventListener("change", onLayout);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      run++;
      gone.abort();
      live?.dispose();
      live = null;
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
        <HomeImg k="hero-keys-candy" w={618} h={626} priority wide narrow={NARROW_SIZES} />
      </div>
    </div>
  );
}
