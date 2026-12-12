"use client";

import { useEffect } from "react";
import { exact, thousands } from "@/lib/user-count-format";

const EVERY = 30_000;
const COUNT = /^[\d,]+$/;

/** One wheel of the odometer: the digits from `from` up to `to` (9 rolls on through 0), or up from blank for a new digit. */
function wheel(from: string, to: string) {
  const steps: string[] = [];
  if (from === " ") steps.push("\u00a0");
  else for (let d = Number(from); d !== Number(to); d = (d + 1) % 10) steps.push(String(d));
  steps.push(to);
  const col = document.createElement("span");
  col.className = "lk-c";
  steps.forEach((s, i) => {
    const step = document.createElement("span");
    step.textContent = s;
    if (i < steps.length - 1) step.setAttribute("aria-hidden", "true");
    col.append(step);
  });
  const box = document.createElement("span");
  box.className = "lk-d";
  box.append(col);
  return { box, col, k: steps.length - 1 };
}

const rolling = new WeakMap<HTMLElement, () => void>();

/** Writes `to` into a .live-n, rolling up only the digits that changed; plain text again once they land. */
function show(el: HTMLElement, to: string, roll: boolean) {
  rolling.get(el)?.();
  const from = el.textContent ?? "";
  if (from === to) return;
  if (!roll || !COUNT.test(from) || !COUNT.test(to)) {
    el.textContent = to;
    return;
  }
  const n = Math.max(from.length, to.length);
  const a = from.padStart(n, " ");
  const b = to.padStart(n, " ");
  const parts: (string | HTMLElement)[] = [];
  const anims: Animation[] = [];
  const wheels: ReturnType<typeof wheel>[] = [];
  for (let i = 0; i < n; i++) {
    if (a[i] === b[i] || b[i] === ",") parts.push(b[i]);
    else {
      const w = wheel(a[i], b[i]);
      wheels.push(w);
      parts.push(w.box);
    }
  }
  el.replaceChildren(...parts);
  for (const { col, k } of wheels) {
    anims.push(
      col.animate([{ transform: "translateY(0)" }, { transform: `translateY(${(-100 * k) / (k + 1)}%)` }], {
        duration: Math.min(1100, 520 + 120 * k),
        easing: "cubic-bezier(.2,.8,.25,1)",
        fill: "forwards",
      }),
    );
  }
  let done = false;
  const settle = () => {
    if (done) return;
    done = true;
    rolling.delete(el);
    anims.forEach((x) => x.cancel());
    el.textContent = to;
  };
  rolling.set(el, settle);
  Promise.all(anims.map((x) => x.finished)).then(settle, () => {});
}

/**
 * Keeps the creator count current: the server renders the count of its last minute, and this asks /api/creator-count
 * again every half minute while the page is in view. A higher count rolls up the hero's exact number (.live-n) and
 * rewrites the rounded ones (.live-k); a still page (#still, Reduce Motion) just changes the number. A failed read, or a
 * lower count from an older cache, keeps the number shown.
 */
export default function LiveK({ initial }: { initial: number | null }) {
  useEffect(() => {
    let shown = initial;
    let last = Date.now();
    let alive = true;
    const read = async () => {
      if (document.hidden) return;
      last = Date.now();
      try {
        const res = await fetch("/api/creator-count");
        if (!res.ok) return;
        const { count } = (await res.json()) as { count?: unknown };
        if (!alive || typeof count !== "number" || !Number.isInteger(count) || (shown != null && count <= shown)) return;
        const wasK = thousands(shown);
        const k = thousands(count);
        shown = count;
        const roll =
          document.documentElement.classList.contains("motion-live") &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches &&
          CSS.supports("height", "1lh");
        document.querySelectorAll<HTMLElement>(".live-n").forEach((el) => show(el, exact(count), roll));
        document.querySelectorAll<HTMLElement>(".live-k").forEach((el) => {
          if (el.textContent === k) return;
          el.textContent = k;
          const named = el.closest<HTMLElement>("[aria-label]");
          const label = named?.getAttribute("aria-label");
          if (named && label) named.setAttribute("aria-label", label.replace(wasK, k));
        });
      } catch {
        // keep the number shown
      }
    };
    const back = () => {
      if (!document.hidden && Date.now() - last >= EVERY) void read();
    };
    const first = window.setTimeout(read, 4000);
    const every = window.setInterval(read, EVERY);
    document.addEventListener("visibilitychange", back);
    return () => {
      alive = false;
      window.clearTimeout(first);
      window.clearInterval(every);
      document.removeEventListener("visibilitychange", back);
    };
  }, [initial]);
  return null;
}
