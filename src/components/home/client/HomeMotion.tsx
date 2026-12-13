"use client";

import { useEffect } from "react";
import { homeAnchors } from "../motion/anchors";

/**
 * The homepage's motion. The menu's links glide to their sections on every layout. The board's motion (motion/home.ts) loads
 * after the page is up, only where the page moves (html.motion-live), in the layout the page opened in: the desktop board
 * (1000 px and up) or the phone layout, which plays the same motion at its own size (Sulan, 2026-12-13: "a lot of animations
 * that are missing that we do have on the web page"), beside phone/PhoneMotion's own (its chains, the plans, the questions,
 * a tap on a charm nothing else moves).
 */
export default function HomeMotion() {
  useEffect(() => {
    const stopAnchors = homeAnchors();
    const root = document.querySelector<HTMLElement>(".vh-board");
    let stopBoard: (() => void) | null = null;
    let cancelled = false;
    if (root && document.documentElement.classList.contains("motion-live")) {
      const phone = !matchMedia("(min-width: 1000px)").matches;
      void import("../motion/home").then(({ startHomeMotion }) => {
        if (!cancelled) stopBoard = startHomeMotion(root, { phone });
      });
    }
    return () => {
      cancelled = true;
      stopAnchors();
      stopBoard?.();
    };
  }, []);
  return null;
}
