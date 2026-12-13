"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// useLayoutEffect logs a warning during SSR; there is no layout to read there.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** The server paints every section. Once hydrated, offscreen sections lift into
 * place once with the same spring as the plates, without hiding readable content. */
export default function Reveal({
  children,
  className = "",
  y = 24,
  duration = 0.6,
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
  as?: "div" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return; // leave it visible
    }

    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setArmed(true);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "160px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const off = armed && !shown;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        transform: off ? `translateY(${y}px)` : "none",
        transition: armed ? `transform ${duration}s var(--ease-plate-in) ${delay}s` : undefined,
      }}
    >
      {children}
    </Tag>
  );
}
