"use client";

import { useEffect } from "react";

/** Once the page has scrolled, the white pills carry a soft shadow so they keep an edge over the white sections. */
export default function PillShadow() {
  useEffect(() => {
    const root = document.documentElement;
    let away: boolean | null = null;
    const lift = () => {
      const a = window.scrollY > 8;
      if (a !== away) root.classList.toggle("pin-away", (away = a));
    };
    lift();
    window.addEventListener("scroll", lift, { passive: true });
    return () => {
      window.removeEventListener("scroll", lift);
      root.classList.remove("pin-away");
    };
  }, []);
  return null;
}
