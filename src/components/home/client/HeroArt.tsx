"use client";

import { useEffect, useRef } from "react";
import HomeImg from "../HomeImg";
import { hasWebGL } from "../hero3d/webgl";
import { HOME_MEDIA_SETS, homeMedia } from "@/lib/home-media";

/** The live hero runs from this width up; below it the phone layout keeps the still. */
const WIDE = "(min-width: 1000px)";
/** How long the 3D scene may take (its chunk, models, screen) before the still's own motion takes over instead. */
const RACE_MS = 9000;

type Live = { start(): void; stop(): void; dispose(): void };

/**
 * The hero's phone and keychain: the Blender still's two layers, server-rendered (the LCP picture and the picture without
 * JavaScript). Once the page has loaded and gone idle, on a wide window with motion on, the live three.js scene
 * (hero3d/hero, its own chunk) takes over from the still where WebGL runs; otherwise the keychain swings and the still
 * phone's screen plays the conversation (hero3d/fallback, no three.js). Below 1000 px either stops and the still shows.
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
    let live: Live | null = null, booted = false, loaded = false, idle = 0, timer = 0;

    const run = (h: Live) => {
      if (gone.signal.aborted) return h.dispose();
      live = h;
      if (wide.matches) h.start();
    };
    const fallback = () =>
      import("../hero3d/fallback")
        .then((m) => run(m.mountFallback({ art, base, signal: gone.signal })))
        .catch((e) => console.warn("hero: the still's motion did not load", e));

    const boot = async () => {
      booted = true;
      if (!hasWebGL()) return fallback();
      const race = new AbortController();
      const end = () => race.abort();
      gone.signal.addEventListener("abort", end);
      const t = window.setTimeout(end, RACE_MS);
      const ended = new Promise<null>((res) => race.signal.addEventListener("abort", () => res(null), { once: true }));
      const h = await Promise.race([
        import("../hero3d/hero").then((m) => m.mountHero({ section, art, look: "candy", base, signal: race.signal })),
        ended,
      ]).catch((e) => {
        console.warn("hero: the 3D scene did not load", e);
        return null;
      });
      clearTimeout(t);
      gone.signal.removeEventListener("abort", end);
      if (h?.ok) return run(h);
      if (!gone.signal.aborted) return fallback();
    };

    const onWide = () => {
      if (!wide.matches) live?.stop();
      else if (live) live.start();
      else if (loaded && !booted) boot();
    };
    const ready = () => {
      loaded = true;
      if (wide.matches) boot();
    };
    const afterLoad = () => {
      if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(ready, { timeout: 2000 });
      else timer = window.setTimeout(ready, 200);
    };
    wide.addEventListener("change", onWide);
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });

    return () => {
      window.removeEventListener("load", afterLoad);
      wide.removeEventListener("change", onWide);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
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
      <HomeImg k="hero-phone-candy" w={618} h={626} className="kc-phone" priority wide />
      <div className="kc-keys">
        <HomeImg k="hero-keys-candy" w={618} h={626} priority wide />
      </div>
    </div>
  );
}
