"use client";

import { Fragment, useEffect, useRef } from "react";
import { HOME_MEDIA_SETS, homeMedia } from "@/lib/home-media";
import { EDIT_CAPTIONS, EDIT_CLIPS, EDIT_CUTS, EDIT_REEL, EDIT_WAVE, type EditCut } from "./editMedia";
import { NUNITO_WEIGHTS, nunito } from "./font";
import { mountGround } from "./ground";
import { clamp, easeInOut, lerp, spring } from "./motion";
import { part, parts, watchOnScreen, whenDrawn } from "./runtime";
import { CARD_STAGE, type LiveCardProps } from "./stage";
import base from "./card.module.css";
import s from "./edit.module.css";

/*
 * The edit card, end to end (lab cards/edit.js, round 4): one loop of about 10 s drawn from a single clock.
 *   0.15 s  your message
 *   0.35 s  all 37 clips land under it, in camera-roll order
 *   0.65 s  a wave runs through them while the last ones land: Vyra watching every clip
 *   1.05 s  the cuts fly out of their clips onto the timeline; from 1.35 s the captions and the reel's sound come in under them
 *   2.35 s  the playhead runs the cut once, the preview flicking through it
 *   3.05 s  the finished reel plays; Vyra: "Your 52-second art montage is ready!"
 *   9.3 s   everything lifts away and it starts again
 * The clock runs only while the card is on screen, so the loop starts from the top when it scrolls in.
 */

const { w: W, h: H } = CARD_STAGE.edit;
const TINT = "#E3F7EB";
const ME = "here’s all my footage from tonight, can you make a reel?";

// the editor's timeline: 18.6 px a second, so the card shows the first 20 s and the rest runs off its edge
const TLX = 362, PPS = 18.6, Y_RULER = 372, Y_CAP = 392, Y_SEG = 418, H_SEG = 44, Y_WAVE = 468, H_WAVE = 28, SHOW = 21.4;
const WAVE_W = 420;
const xAt = (sec: number) => TLX + sec * PPS;
const T = {
  me: 150, grid: 350, gridStep: 10, scan: 650, scanStep: 30, scanDur: 300, fly: 1050, flyStep: 38, flyDur: 620, flyW: 15,
  cap: 1450, capStep: 26, wave: 1350, waveStep: 0.9, sweep: 2350, sweepDur: 650, play: 3050, reply: 3150, out: 9300, outDur: 500,
  loop: 9900,
} as const;

const media = (file: string) => homeMedia(HOME_MEDIA_SETS.editCard + file);

/** Where each clip sits in the grid under the message: rows of 8, the last 5 to the right. */
const TILES = EDIT_CLIPS.map((_, i) => {
  const r = Math.floor(i / 8), c = r === 4 ? i - 32 + 3 : i % 8;
  return { r, c, x: 69 + c * 33 };
});
const CUTS = EDIT_CUTS.map((c, k) => ({
  ...c,
  x1: xAt(c.a) + 0.75,
  w1: Math.max(2, (c.b - c.a) * PPS - 1.5),
  t0: T.fly + k * T.flyStep,
}));
const CAPS = EDIT_CAPTIONS.map((c, j) => {
  const w = Math.max(3, (c.b - c.a) * PPS - 1);
  return { left: xAt(c.a) + 0.5, w, text: w >= 30 ? c.t : "", t0: T.cap + j * T.capStep };
});
const RULER = [0, 5, 10, 15];

const reelTime = (ct: number) => {
  const [a, b] = EDIT_REEL.parts;
  return ct < a[1] - a[0] ? a[0] + ct : b[0] + (ct - (a[1] - a[0]));
};
const cutAt = (sec: number): EditCut => EDIT_CUTS.find((c) => sec >= c.a && sec < c.b) ?? EDIT_CUTS[0];

export default function EditCard({ onReady }: LiveCardProps) {
  const stage = useRef<HTMLDivElement>(null);
  const ready = useRef(onReady);
  useEffect(() => {
    ready.current = onReady;
  }, [onReady]);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    return runEditCard(el, () => ready.current());
  }, []);

  return (
    <div ref={stage} className={`${base.stage} ${nunito.variable}`} style={{ width: W, height: H, background: TINT }}>
      <div className={base.win} style={{ left: 48, top: 48, width: 760, height: 560 }} />
      <div className={s.divider} />
      <div className={s.lane} style={{ top: Y_CAP, height: 20 }} />
      <div className={s.lane} style={{ top: Y_SEG, height: H_SEG }} />
      <div className={s.lane} style={{ top: Y_WAVE, height: H_WAVE }} />
      <div className={s.ruler}>
        {RULER.map((sec) => (
          <Fragment key={sec}>
            <span style={{ left: xAt(sec) - (sec ? 9 : 0), top: Y_RULER - 4 }}>0:{String(sec).padStart(2, "0")}</span>
            <b style={{ left: xAt(sec), top: Y_RULER - 4 + 15 }} />
          </Fragment>
        ))}
      </div>
      <div className={s.prev}>
        {/* eslint-disable-next-line @next/next/no-img-element -- the preview's frame, swapped by the clock */}
        <img data-part="prev" alt="" draggable={false} style={{ opacity: 0 }} />
        <video
          data-part="reel"
          poster={media(EDIT_REEL.poster)}
          muted
          playsInline
          loop
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          style={{ opacity: 0 }}
        />
      </div>
      <div data-part="chat" className={s.chat}>
        <div className={`${base.vy} ${s.bubbles}`}>
          <div data-part="me" className={`${base.row} ${base.me}`} style={{ transformOrigin: "100% 100%", opacity: 0 }}>
            <div className={base.b}>{ME}</div>
          </div>
        </div>
      </div>
      <div className={s.grid}>
        {EDIT_CLIPS.map((file, i) => (
          <div key={file} data-part="tile" className={s.tile} style={{ left: TILES[i].x, opacity: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- exact small frames drawn by the clock */}
            <img src={media(file)} alt="" draggable={false} />
            <i />
          </div>
        ))}
      </div>
      <div data-part="reply" className={s.reply}>
        <div className={`${base.vy} ${s.bubbles}`}>
          <div data-part="said" className={base.row} style={{ transformOrigin: "0% 100%", opacity: 0 }}>
            <div className={base.b}>
              Your <span className={s.nowrap}>52-second</span> art montage is ready!
            </div>
          </div>
        </div>
      </div>
      {CUTS.map((c) => (
        <div key={c.img} data-part="cut" className={s.fly}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the clip the cut leaves */}
          <img src={media(EDIT_CLIPS[c.clip])} alt="" draggable={false} />
          {/* eslint-disable-next-line @next/next/no-img-element -- the cut it becomes */}
          <img src={media(c.img)} alt="" draggable={false} />
        </div>
      ))}
      {CAPS.map((c) => (
        <div key={c.t0} data-part="cap" className={s.cap} style={{ left: c.left, top: Y_CAP, width: c.w }}>
          {c.text}
        </div>
      ))}
      <canvas data-part="wave" className={s.wave} style={{ left: TLX, top: Y_WAVE, width: WAVE_W, height: H_WAVE }} />
      <div data-part="playhead" className={s.ph} style={{ left: xAt(0) }} />
    </div>
  );
}

/** Wires the card's clock to its markup; returns the cleanup. */
function runEditCard(stage: HTMLDivElement, onReady: () => void): () => void {
  const chat = part(stage, "chat"), meRow = part(stage, "me"), reply = part(stage, "reply"), said = part(stage, "said");
  const prevImg = part<HTMLImageElement>(stage, "prev"), video = part<HTMLVideoElement>(stage, "reel");
  const wave = part<HTMLCanvasElement>(stage, "wave"), ph = part(stage, "playhead");
  const tiles = parts(stage, "tile").map((e, i) => ({ e, ring: e.querySelector("i"), ...TILES[i], y: 0 }));
  const cuts = parts(stage, "cut").map((e, k) => ({ ...CUTS[k], e, to: e.querySelectorAll("img")[1], x0: 0, y0: 0 }));
  const caps = parts(stage, "cap").map((e, j) => ({ e, t0: CAPS[j].t0 }));
  video.muted = true;
  video.src = media(EDIT_REEL.src);

  const dpr = Math.max(1, Math.min(3, Math.round(window.devicePixelRatio || 1)));
  wave.width = WAVE_W * dpr;
  wave.height = H_WAVE * dpr;
  const wctx = wave.getContext("2d");
  const ground = mountGround(stage, base.ground, {
    tint: TINT, ink: "#4CC386", mix: 0.36, reach: 0.8, hot: [0, 0], width: W, height: H,
  });

  // where the clips sit: the message's height (once its font is in) decides the grid's top
  const layout = () => {
    const gridTop = 68 + chat.offsetHeight + 10;
    for (const t of tiles) {
      t.y = gridTop + t.r * 56;
      t.e.style.top = `${t.y}px`;
    }
    reply.style.top = `${gridTop + 5 * 56 - 3 + 14}px`;
    for (const c of cuts) {
      c.x0 = tiles[c.clip].x;
      c.y0 = tiles[c.clip].y;
    }
  };

  let lastPrev = "";
  const setPrev = (file: string) => {
    if (file !== lastPrev) {
      prevImg.src = media(file);
      lastPrev = file;
    }
    prevImg.style.opacity = "1";
  };
  const pop = (e: HTMLElement, ms: number, fade: number, lift = 10) => {
    const k = spring(ms, 16, 0.6);
    e.style.opacity = String(clamp(k * 2.2) * fade);
    e.style.transform = `translateY(${((1 - k) * lift).toFixed(2)}px) scale(${(0.94 + 0.06 * k).toFixed(4)})`;
  };
  const drawWave = (t: number) => {
    if (!wctx) return;
    wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    wctx.clearRect(0, 0, WAVE_W, H_WAVE);
    wctx.fillStyle = "#8BB2F2";
    const { peaks, step } = EDIT_WAVE;
    for (let x = 0; x < WAVE_W; x += 3) {
      const k = spring(t - (T.wave + x * T.waveStep), 18, 0.7);
      if (k <= 0) continue;
      const a = peaks[Math.min(peaks.length - 1, Math.floor(x / PPS / step))] || 0;
      const h = Math.max(1.5, (3 + a * (H_WAVE - 6)) * k);
      wctx.beginPath();
      if (typeof wctx.roundRect === "function") wctx.roundRect(x, (H_WAVE - h) / 2, 2, h, 1);
      else wctx.rect(x, (H_WAVE - h) / 2, 2, h);
      wctx.fill();
    }
  };

  /** Draws moment t of the loop; live when the reel is actually playing in the preview. */
  const render = (t: number, live: boolean) => {
    const out = clamp((t - T.out) / T.outDur), fade = 1 - out;
    pop(meRow, t - T.me, fade);
    pop(said, t - T.reply, fade);
    // the clips: in, the watching wave, a ring as each cut leaves its clip
    const ring = new Map<number, number>();
    for (const c of cuts) {
      const d = t - c.t0;
      if (d > 0 && d < 380) ring.set(c.clip, Math.max(ring.get(c.clip) ?? 0, 1 - d / 380));
    }
    tiles.forEach((tl, i) => {
      const k = spring(t - (T.grid + i * T.gridStep), 17, 0.62);
      const d = t - (T.scan + (tl.r + tl.c) * T.scanStep), bump = d > 0 && d < T.scanDur ? Math.sin((Math.PI * d) / T.scanDur) : 0;
      tl.e.style.opacity = String(clamp(k * 1.6) * fade);
      tl.e.style.transform = `translateY(${((1 - k) * 8).toFixed(2)}px) scale(${(0.7 + 0.3 * k + 0.12 * bump).toFixed(4)})`;
      tl.e.style.filter = bump ? `brightness(${(1 + 0.22 * bump).toFixed(3)})` : "";
      tl.e.style.zIndex = bump > 0.2 ? "2" : "";
      if (tl.ring) tl.ring.style.opacity = (ring.get(i) ?? 0).toFixed(3);
    });
    // the cuts flying onto the timeline
    let landed: (typeof cuts)[number] | null = null;
    for (const c of cuts) {
      const d = t - c.t0;
      if (d <= 0) {
        c.e.style.opacity = "0";
        continue;
      }
      const k = spring(d, T.flyW, 0.66), u = clamp(d / T.flyDur);
      const x = lerp(c.x0, c.x1, k), y = lerp(c.y0, Y_SEG, k) - 60 * Math.sin(Math.PI * clamp(d / 480));
      const st = c.e.style;
      st.left = `${x.toFixed(2)}px`;
      st.top = `${y.toFixed(2)}px`;
      st.width = `${lerp(30, c.w1, clamp(k)).toFixed(2)}px`;
      st.height = `${lerp(53, H_SEG, clamp(k)).toFixed(2)}px`;
      st.opacity = String(fade);
      st.borderRadius = `${lerp(6, 5, u)}px`;
      st.zIndex = u < 1 ? "6" : "4";
      if (c.to) c.to.style.opacity = clamp((u - 0.15) * 2).toFixed(3);
      if (u > 0.75) landed = c;
    }
    for (const c of caps) {
      const k = spring(t - c.t0, 18, 0.58);
      c.e.style.opacity = String(clamp(k * 2) * fade);
      c.e.style.transform = `scaleY(${clamp(k, 0, 1.2).toFixed(4)})`;
    }
    drawWave(t);
    wave.style.opacity = String(fade);
    // the playhead and the preview
    let at = 0;
    if (t >= T.sweep && t < T.sweep + T.sweepDur) at = easeInOut((t - T.sweep) / T.sweepDur) * (SHOW - 0.4);
    else if (t >= T.sweep + T.sweepDur && t < T.play) at = (SHOW - 0.4) * (1 - spring(t - T.sweep - T.sweepDur, 14, 0.8));
    else if (t >= T.play) at = live ? reelTime(video.currentTime) : reelTime(((t - T.play) / 1000) % 12.4);
    ph.style.left = `${xAt(clamp(at, 0, 40)).toFixed(2)}px`;
    ph.style.opacity = String(fade);
    const playing = t >= T.play && t < T.out + T.outDur;
    if (playing && live) {
      prevImg.style.opacity = "0";
      video.style.opacity = String(fade);
    } else {
      video.style.opacity = "0";
      if (playing || (t >= T.sweep && t < T.play)) setPrev(cutAt(at).img);
      else if (landed) setPrev(landed.img);
      else prevImg.style.opacity = "0";
      if (out > 0) prevImg.style.opacity = String(fade);
    }
  };

  // the clock: it advances only while the card is on screen and the page is visible
  let disposed = false, started = false, onScreen = false, raf = 0, last = 0, elapsed = 0, inPlay = false;
  const play = () => {
    video.play().catch(() => undefined);
  };
  const tick = (now: number) => {
    raf = 0;
    if (!onScreen || document.hidden) return;
    elapsed += Math.min(100, Math.max(0, now - last));
    last = now;
    const t = elapsed % T.loop;
    const inRange = t >= T.play && t < T.out + T.outDur;
    if (inRange && !inPlay) {
      inPlay = true;
      video.currentTime = 0;
      play();
    } else if (!inRange && inPlay) {
      inPlay = false;
      video.pause();
    }
    render(t, inPlay && !video.paused);
    ground?.draw(elapsed / 1000);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    const run = started && onScreen && !document.hidden;
    if (run && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
      if (inPlay && video.paused) play();
    } else if (!run) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      video.pause();
    }
  };
  const stopWatching = watchOnScreen(stage, (on) => {
    onScreen = on;
    sync();
  });
  document.addEventListener("visibilitychange", sync);

  whenDrawn(stage, nunito.style.fontFamily, NUNITO_WEIGHTS).then(() => {
    if (disposed) return;
    layout();
    render(0, false);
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
    video.pause();
    video.removeAttribute("src");
    video.load();
    ground?.dispose();
  };
}
