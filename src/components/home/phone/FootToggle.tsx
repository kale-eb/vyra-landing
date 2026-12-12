"use client";

import { useState } from "react";

/** A footer column's title: plain on the board; below 1000 px a button that opens and closes the column's links. */
export default function FootToggle({ title }: { title: string }) {
  const [open, setOpen] = useState(false);
  const id = `foot-${title.toLowerCase().replace(/\W+/g, "-")}`;
  return (
    <>
      <span className="dt-only">{title}</span>
      <button
        type="button"
        className="ph-only foot-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={(e) => {
          const col = e.currentTarget.closest(".foot-col");
          const next = !open;
          setOpen(next);
          col?.classList.toggle("open", next);
        }}
      >
        {title}
      </button>
    </>
  );
}
