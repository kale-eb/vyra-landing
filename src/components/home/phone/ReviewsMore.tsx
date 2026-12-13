"use client";

import { useRef, useState } from "react";

/**
 * The phone's "See more" under its five reviews (Sulan, 2026-12-12: "a super small teeny tiny cutie patootie see more link so
 * that we can include the rest of the reviews ... collapsed at the start"): it unfolds the rest of the board's nine in place
 * (home-phone.css .rv-wall[data-more]), and "See less" folds them away again with the link kept where the thumb is.
 */
export default function ReviewsMore() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const toggle = () => {
    const btn = ref.current;
    const wall = btn?.closest<HTMLElement>(".rv-wall");
    if (!btn || !wall) return;
    const next = !open;
    const before = btn.getBoundingClientRect().top;
    wall.toggleAttribute("data-more", next);
    setOpen(next);
    // folding away the cards above the link would carry it up off the screen: scroll so it stays under the thumb
    if (!next) window.scrollBy(0, btn.getBoundingClientRect().top - before);
  };
  return (
    <button ref={ref} type="button" className="ph-only rv-more" aria-expanded={open} aria-controls="rv-board" onClick={toggle} data-layer="See more">
      {open ? "See less" : "See more"}
    </button>
  );
}
