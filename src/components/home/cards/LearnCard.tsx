"use client";

import { useEffect, useRef } from "react";
import { askSizes, boardSizes, HOME_MEDIA_SETS, homeMedia } from "@/lib/home-media";
import { NUNITO_WEIGHTS, nunito } from "./font";
import { mountGround } from "./ground";
import { LEARN_COVERS } from "./learnMedia";
import { parts, watchOnScreen, whenDrawn } from "./runtime";
import { CARD_STAGE, type LiveCardProps } from "./stage";
import base from "./card.module.css";
import s from "./learn.module.css";

/*
 * The library card (lab cards/learn.js, round 6): round 4's crate of your own reels, standing still. The row never slides;
 * it stands as the Paper board shows it, cover 23 (last week's all-nighter) pulled out of the row, every other cover in its
 * place on the angle. Under the pointer a cover comes up LIFT px, like a book pulled up by its top, and turns a little toward
 * you (TURN of its angle); it drops back when the pointer leaves. The ground keeps its slow drift while the card is on screen.
 */

const { w: W, h: H } = CARD_STAGE.learn;
const TINT = "#EEE9FF";
const ASK = "can you edit this one like last week’s?";
const SAY = "On it! Same cursive title and beat cuts as last time";

const CW = 172, CH = Math.round((CW * 16) / 9), CRATE_H = 470, ROW_B = 66, FOCUS = 0.56, PULL = 92;
const GAP = CW * 0.25, EX = CW * 0.5, MAXA = 56;
const LIFT = 22, TURN = 0.3;
/** the cover pulled out of the row, and where its middle stands */
const PHI = 23, FX = W * FOCUS;

const media = (file: string) => homeMedia(HOME_MEDIA_SETS.learnCard + file);
/**
 * A cover's picture: 360 x 640 and, for denser or larger shelves, 630 x 1120 cut from the same Instagram cover. A cover is
 * CW of the stage's px wide (the pulled one up to 207), on a stage drawn 529 px wide on a phone, 706 on a tablet and the
 * board's 1200 above.
 */
const coverSet = (file: string) => `${media(file)} 360w, ${media(file.replace(/\.webp$/, "-w630.webp"))} 630w`;
const coverSizes = (w: number) =>
  askSizes(`(max-width: 639.98px) ${Math.ceil((w * 529) / W)}px, (max-width: 999.98px) ${Math.ceil((w * 706) / W)}px, ${boardSizes(w)}`);
const COVER_SIZES = coverSizes(CW);
const PULLED_SIZES = coverSizes(207);

/** How open the row is at slot i: the covers near the pulled one stand further apart and face you more. */
const openAt = (i: number) => Math.exp(-(i - PHI) * (i - PHI) * 1.6);

/** Each cover's place on the shelf; the shelf never moves, so only covers that can stand on the card are drawn. */
const SHELF = (() => {
  const run = [0];
  for (let i = 1; i < LEARN_COVERS.length; i++) run.push(run[i - 1] + GAP + EX * openAt(i - 1));
  return LEARN_COVERS.map((cover, slot) => ({ ...cover, slot, x: FX + run[slot] - run[PHI] - CW / 2, o: openAt(slot), p: slot === PHI ? 1 : 0 }))
    .filter((c) => c.x >= -CW * 2 && c.x <= W + CW * 2);
})();
type Slot = (typeof SHELF)[number];

/** A cover's transform, h (0..1) how far it is lifted under the pointer. */
function standing({ x, o, p }: Slot, h: number): string {
  const ang = MAXA * (1 - o) * (1 - p) * (1 - TURN * h), z = o * 120 + p * 70 + h * 24;
  return `translate3d(${x.toFixed(1)}px,${(-PULL * p - LIFT * h).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${ang.toFixed(2)}deg) scale(${(1 + o * 0.06 + p * 0.05).toFixed(3)})`;
}

export default function LearnCard({ onReady }: LiveCardProps) {
  const stage = useRef<HTMLDivElement>(null);
  const ready = useRef(onReady);
  useEffect(() => {
    ready.current = onReady;
  }, [onReady]);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    return runLearnCard(el, () => ready.current());
  }, []);

  return (
    <div ref={stage} className={`${base.stage} ${nunito.variable}`} style={{ width: W, height: H, background: TINT }}>
      <div className={s.talk}>
        <div className={`${base.vy} ${s.chat}`}>
          <div className={`${base.row} ${base.me}`}>
            <div className={base.b}>{ASK}</div>
          </div>
          <div className={base.row}>
            <div className={`${base.b} ${s.answer}`}>{SAY}</div>
          </div>
        </div>
      </div>
      <div className={s.crate} style={{ top: H - CRATE_H, width: W, height: CRATE_H }}>
        <div className={s.plank} style={{ bottom: ROW_B - 22 }} />
        <div className={s.shelf} style={{ bottom: ROW_B, height: CH }}>
          {SHELF.map((c) => (
            <div
              key={c.slot}
              data-part="cover"
              className={s.cover}
              style={{ width: CW, height: CH, transform: standing(c, 0), zIndex: c.p > 0.05 ? 50 + Math.round(c.p * 10) : undefined }}
            >
              <div className={s.pic}>
                {/* eslint-disable-next-line @next/next/no-img-element -- exact small covers on a 3D shelf */}
                <img src={media(c.cover)} srcSet={coverSet(c.cover)} sizes={c.p ? PULLED_SIZES : COVER_SIZES} alt="" draggable={false} />
              </div>
              <i className={`${s.mark} ${s[c.col]}${c.slot % 3 === 2 ? ` ${s.markRight}` : ""}`}>{c.mark}</i>
              <div className={s.tag}>
                <b>{c.top}</b>
                {c.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Wires the pointer and the ground's clock to the card's markup; returns the cleanup. */
function runLearnCard(stage: HTMLDivElement, onReady: () => void): () => void {
  const covers = parts(stage, "cover").map((e, k) => ({ e, slot: SHELF[k], h: 0, target: 0 }));
  const ground = mountGround(stage, base.ground, {
    tint: TINT, ink: "#8E78FF", mix: 0.36, reach: 0.8, hot: [1, 0], width: W, height: H,
  });

  let disposed = false, started = false, onScreen = false, raf = 0, last = 0, elapsed = 0;
  // each cover eases toward its target on a light spring (quicker up than down)
  const tick = (now: number) => {
    raf = 0;
    if (!onScreen || document.hidden) return;
    const dt = Math.min(100, Math.max(0, now - last));
    last = now;
    elapsed += dt;
    for (const c of covers) {
      if (c.h === c.target) continue;
      c.h += (c.target - c.h) * (1 - Math.exp((-dt / 1000) * (c.target > c.h ? 14 : 10)));
      if (Math.abs(c.target - c.h) < 0.002) c.h = c.target;
      c.e.style.transform = standing(c.slot, c.h);
    }
    ground?.draw(elapsed / 1000);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    const run = started && onScreen && !document.hidden;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    } else if (!run && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const stopWatching = watchOnScreen(stage, (on) => {
    onScreen = on;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  const hover = covers.map((c) => {
    const enter = () => {
      c.target = 1;
    };
    const leave = () => {
      c.target = 0;
    };
    c.e.addEventListener("pointerenter", enter);
    c.e.addEventListener("pointerleave", leave);
    return () => {
      c.e.removeEventListener("pointerenter", enter);
      c.e.removeEventListener("pointerleave", leave);
    };
  });

  whenDrawn(stage, nunito.style.fontFamily, NUNITO_WEIGHTS).then(() => {
    if (disposed) return;
    ground?.draw(0);
    started = true;
    sync();
    onReady();
  });

  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    stopWatching();
    document.removeEventListener("visibilitychange", sync);
    hover.forEach((off) => off());
    ground?.dispose();
  };
}
