"use client";

import { useEffect } from "react";

const hide = (el: Element) => (el as HTMLElement).style.setProperty("display", "none", "important");

/**
 * No floating "Get paid to create content" button on the homepage (Caleb, 2026-12-11). The root layout's Favente script
 * floats it on any page without a #favente-recruit container and pins it there with inline !important styles, so this
 * page turns it off on the element itself, whenever it comes, and gives it back when the page is left.
 */
export default function FaventeOff() {
  useEffect(() => {
    const body = document.body;
    body.querySelectorAll(":scope > favente-embed").forEach(hide);
    const mo = new MutationObserver((records) =>
      records.forEach((r) => r.addedNodes.forEach((n) => n instanceof Element && n.localName === "favente-embed" && hide(n))),
    );
    mo.observe(body, { childList: true });
    return () => {
      mo.disconnect();
      body.querySelectorAll<HTMLElement>(":scope > favente-embed").forEach((el) => el.style.setProperty("display", "block", "important"));
    };
  }, []);
  return null;
}
