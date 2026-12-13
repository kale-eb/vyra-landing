"use client";

import { useCallback, useState } from "react";

export default function ReelPlayer({ src, title }: { src: string; title: string }) {
  const [ready, setReady] = useState(false);

  const watch = useCallback((element: HTMLDivElement | null) => {
    if (!element) return;
    // Native iframe lazy loading can fetch Instagram several screens ahead.
    // Start just before the player is visible, then keep it mounted during playback.
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setReady(true);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const player = (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allow="encrypted-media; picture-in-picture"
      allowFullScreen
      className="block h-full w-full border-0"
    />
  );

  return (
    <div
      ref={ready ? undefined : watch}
      className="box-content h-[660px] overflow-hidden rounded-xl border border-[var(--surface-border)] bg-white"
    >
      {ready ? player : <noscript>{player}</noscript>}
    </div>
  );
}
