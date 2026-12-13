"use client";

import { useEffect } from "react";

/**
 * Without an inline slot Favente appends its button directly to the body. Its
 * fixed position covers article text and footer links. Keep the same widget,
 * events and destination, in normal flow after the footer. The inline pricing
 * card and the homepage each have their own behavior.
 */
export default function FooterRecruit() {
  useEffect(() => {
    const overrides = { position: "static", width: "fit-content", margin: "0 auto 36px" };
    const restore = new Map<HTMLElement, () => void>();

    function place() {
      for (const el of document.querySelectorAll<HTMLElement>("body > favente-embed")) {
        if (restore.has(el) || getComputedStyle(el).position !== "fixed") continue;
        // The vendor sets these properties inline with !important.
        const original = Object.keys(overrides).map((key) => ({
          key,
          value: el.style.getPropertyValue(key),
          priority: el.style.getPropertyPriority(key),
        }));
        restore.set(el, () => {
          for (const { key, value, priority } of original) el.style.setProperty(key, value, priority);
        });
        for (const [key, value] of Object.entries(overrides)) el.style.setProperty(key, value, "important");
      }
    }
    place();
    const observer = new MutationObserver(place);
    observer.observe(document.body, { childList: true });
    return () => {
      observer.disconnect();
      restore.forEach((reset) => reset());
    };
  }, []);
  return null;
}
