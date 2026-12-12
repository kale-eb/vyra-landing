"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The phone's menu (below 1000 px): a button in the top pill that opens a sheet with the pill's links. On the board the
 * same links sit in the pill itself, so this never shows there.
 */
export default function PhoneMenu({ links, login }: { links: { href: string; label: string }[]; login: string }) {
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!sheet.current?.contains(t) && !button.current?.contains(t)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [open]);
  return (
    <>
      <button
        ref={button}
        type="button"
        className="ph-only ph-menu-btn"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="ph-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <i />
        <i />
      </button>
      <nav ref={sheet} id="ph-menu" className={`ph-only ph-sheet${open ? " open" : ""}`} aria-label="Menu" hidden={!open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className="ph-xs" href={login}>
          Log in
        </a>
      </nav>
    </>
  );
}
