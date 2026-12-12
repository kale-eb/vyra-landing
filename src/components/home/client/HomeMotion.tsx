"use client";

import { useEffect } from "react";
import { homeAnchors } from "../motion/anchors";

/**
 * The homepage's motion. The menu's links glide to their sections on every layout. The board's motion (motion/home.ts) loads
 * after the page is up, only where the page moves (html.motion-live) and only on the desktop board (1000 px and up; the phone
 * layout has its own).
 */
export default function HomeMotion() {
  useEffect(() => {
    const stopAnchors = homeAnchors();
    const root = document.querySelector<HTMLElement>(".vh-board");
    let stopBoard: (() => void) | null = null;
    let cancelled = false;
    if (root && document.documentElement.classList.contains("motion-live") && matchMedia("(min-width: 1000px)").matches) {
      void import("../motion/home").then(({ startHomeMotion }) => {
        if (!cancelled) stopBoard = startHomeMotion(root);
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
