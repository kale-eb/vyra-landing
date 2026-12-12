"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { CARD_STAGE, type CardBeat, type LiveCardProps } from "../cards/stage";

const CARDS: Record<CardBeat, ComponentType<LiveCardProps>> = {
  edit: dynamic(() => import("../cards/EditCard"), { ssr: false }),
  learn: dynamic(() => import("../cards/LearnCard"), { ssr: false }),
};

/** The card is mounted this far ahead of the viewport (the lab's liveCards), so it is drawn before it scrolls in. */
const AHEAD = "900px 0px 900px 0px";
const FADE_MS = 400;

/** The frame's own picture: the still the live card is drawn over. */
const stillOf = (frame: HTMLElement) =>
  Array.from(frame.children).find((el): el is HTMLImageElement => el instanceof HTMLImageElement) ?? null;

/**
 * A live card over the still picture in its frame (the job card, the library card). The still stays rendered underneath:
 * it is what loads first, what no-JS and Reduce Motion see, and the fallback. Where the page moves, the card is mounted a
 * little before it scrolls in, drawn on its own fixed stage scaled the way the still is drawn (object-fit: cover), faded in
 * once its media is decoded, and only then is the still under it hidden.
 */
export default function LiveCard({ beat, title }: { beat: CardBeat; title: string }) {
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const onReady = useCallback(() => setShown(true), []);

  useEffect(() => {
    const frame = root.current?.parentElement;
    if (!frame || !document.documentElement.classList.contains("motion-live")) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setMounted(true);
      },
      { rootMargin: AHEAD },
    );
    io.observe(frame);
    return () => io.disconnect();
  }, []);

  // the stage follows the still's box (or the frame's, where there is no still) in the frame's own px
  useEffect(() => {
    const el = root.current, stage = box.current, frame = el?.parentElement;
    if (!mounted || !el || !stage || !frame) return;
    const still = stillOf(frame);
    const { w, h } = CARD_STAGE[beat];
    const sizes = new Map<Element, { w: number; h: number }>();
    const fit = () => {
      const pic = still && still.offsetParent === frame ? sizes.get(still) : undefined;
      const over = pic && pic.w > 0 ? pic : sizes.get(el);
      if (!over || !over.w) return;
      const x = over === pic && still ? still.offsetLeft : 0, y = over === pic && still ? still.offsetTop : 0;
      const k = Math.max(over.w / w, over.h / h);
      stage.style.transform = `translate(${x + (over.w - w * k) / 2}px, ${y + (over.h - h * k) / 2}px) scale(${k})`;
    };
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const b = e.borderBoxSize[0];
        if (b) sizes.set(e.target, { w: b.inlineSize, h: b.blockSize });
      }
      fit();
    });
    ro.observe(el);
    if (still) ro.observe(still);
    return () => ro.disconnect();
  }, [mounted, beat]);

  useEffect(() => {
    const frame = root.current?.parentElement;
    const still = shown && frame ? stillOf(frame) : null;
    if (!still) return;
    const t = window.setTimeout(() => {
      still.style.visibility = "hidden";
    }, FADE_MS);
    return () => {
      window.clearTimeout(t);
      still.style.visibility = "";
    };
  }, [shown]);

  const Card = CARDS[beat];
  const { w, h } = CARD_STAGE[beat];
  return (
    <div
      ref={root}
      className="live-card"
      data-live-card={beat}
      hidden={!mounted}
      role={shown ? "img" : undefined}
      aria-label={shown ? title : undefined}
      aria-hidden={shown ? undefined : true}
      style={{ opacity: shown ? 1 : 0, transition: `opacity ${FADE_MS}ms ease`, pointerEvents: shown ? undefined : "none" }}
    >
      {mounted && (
        <div ref={box} style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 0" }}>
          <Card onReady={onReady} />
        </div>
      )}
    </div>
  );
}
