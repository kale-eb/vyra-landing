"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import Gap from "../Gap";
import Lines from "../Lines";
import HomeImg from "../HomeImg";

type Item = { q: string; lines: readonly string[] };
type Said = { key: number; i: number };

const KEEP = 4;
const PHONE = "(max-width: 999.98px)";
/** Room over the newest exchange in the phone layout's window, where the one before it fades out. */
const FADE_ROOM = 40;
const subscribe = () => () => {};
const onNarrow = (cb: () => void) => {
  const m = matchMedia(PHONE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

function Exchange({ item, earlier }: { item: Item; earlier: boolean }) {
  return (
    <div className={`qa-ex${earlier ? " qa-earlier" : ""}`} data-layer={earlier ? "Earlier exchange" : "Exchange"}>
      <div className="qa-you" data-layer="You">
        <p className="qa-ask sans b24 white" data-layer="You asked">
          {item.q}
        </p>
      </div>
      <Gap h={14} />
      <div className="qa-vyra" data-layer="Vyra">
        <div className="qa-said" data-layer="Vyra answered">
          <Lines as="p" lines={item.lines} className={`sans b24 ${earlier ? "muted" : "ink"}`} />
        </div>
      </div>
    </div>
  );
}

/** The phone layout's window: tall enough for the longest exchange, measured on a hidden copy of the newest one. */
function tallest(clip: HTMLElement, items: readonly Item[]) {
  const ex = clip.querySelector<HTMLElement>(".qa-thread > .qa-ex:last-child");
  if (!ex) return clip.offsetHeight;
  const probe = ex.cloneNode(true) as HTMLElement;
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = "position:absolute;left:0;right:0;top:0;margin:0;visibility:hidden;pointer-events:none";
  clip.append(probe);
  const ask = probe.querySelector(".qa-ask"), said = probe.querySelector(".qa-said > p");
  let h = 0;
  for (const it of items) {
    if (ask) ask.textContent = it.q;
    if (said) said.textContent = it.lines.join(" ");
    h = Math.max(h, probe.offsetHeight);
  }
  probe.remove();
  return Math.ceil(h) + FADE_ROOM;
}

/** One of the spring curves home.css writes as CSS linear() easings. */
const spring = (name: "text" | "card", fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--ease-${name}`).trim() || fallback;

/** How an exchange arrives: the question is sent, the tile perks up, the answer comes in line by line (live.js arrive). */
function arrive(ex: HTMLElement, tile: HTMLElement | null, d: number) {
  const you = ex.querySelector<HTMLElement>(".qa-ask");
  const said = ex.querySelector<HTMLElement>(".qa-said");
  const lines = Array.from(ex.querySelectorAll<HTMLElement>(".qa-said .ln"));
  const ease = spring("card", "cubic-bezier(.2,.9,.25,1.1)");
  const text = spring("text", "ease-out");
  if (you) {
    you.style.transformOrigin = "100% 100%";
    you.animate(
      [{ transform: "translate3d(28px,12px,0) scale(.9)", opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
      { duration: 850, delay: d, easing: ease, fill: "backwards" },
    );
  }
  tile?.animate(
    [
      { transform: "none" },
      { transform: "translate3d(0,-8px,0) scale(.95,1.06)", offset: 0.3 },
      { transform: "translate3d(0,1px,0) scale(1.03,.97)", offset: 0.62 },
      { transform: "none" },
    ],
    { duration: 560, delay: d + 380, easing: "ease-out" },
  );
  if (said) {
    said.style.transformOrigin = "0 0";
    said.animate(
      [{ transform: "translate3d(0,14px,0) scale(.96)", opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }],
      { duration: 790, delay: d + 640, easing: ease, fill: "backwards" },
    );
  }
  lines.forEach((l, i) =>
    l.animate([{ transform: "translate3d(0,10px,0)", opacity: 0 }, { transform: "none", opacity: 1 }], {
      duration: 440,
      delay: d + 760 + i * 70,
      easing: text,
      fill: "backwards",
    }),
  );
  return d + 760 + lines.length * 70 + 440;
}

/**
 * 8 · Questions, live: tap a question and it joins the chat and Vyra answers it, the way it does in the app. Before the page
 * is interactive (and for crawlers) every question is a native disclosure holding its whole answer; once it is, the questions
 * become buttons and the answers come in the chat window, which keeps the last few exchanges.
 * In the phone layout the questions stay disclosures, one open at a time, each answer in Vyra's bubble right under its
 * question (Sulan, 2026-12-12: "you cannot have the FAQs UNDER the responses ... needs to be where i can input any FAQ and
 * see the answer easily quickly"); the first one opens once the page is interactive.
 */
export default function QuestionsChat({ items, open, intro }: { items: readonly Item[]; open: number; intro: React.ReactNode }) {
  const live = useSyncExternalStore(subscribe, () => true, () => false);
  const narrow = useSyncExternalStore(onNarrow, () => matchMedia(PHONE).matches, () => false);
  // the chat window and its buttons (the board); the phone layout keeps the disclosures
  const chat = live && !narrow;
  const [now, setNow] = useState(open);
  const [thread, setThread] = useState<Said[]>([
    { key: 0, i: 0 },
    { key: 1, i: open },
  ]);
  const [entrance, setEntrance] = useState<"rest" | "waiting" | "in">("rest");
  const root = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const tile = useRef<HTMLSpanElement>(null);
  const moving = useRef<{ before: number } | null>(null);
  const busy = useRef(false);
  const nextKey = useRef(2);
  const moves = useRef(false);

  useEffect(() => {
    const c = clip.current;
    if (!c) return;
    // the thread's box keeps its first height: later exchanges push the earlier ones up and out of its top. In the phone
    // layout it holds the longest exchange instead, so the row of questions under it stays put whichever one is open.
    // Crossing between the layouts measures again under the new one's styles.
    const phone = matchMedia(PHONE);
    let w = 0;
    const fit = (again: boolean) => {
      if (!phone.matches) {
        if (!again) return;
        w = 0;
        c.style.height = "";
        c.style.height = `${c.offsetHeight}px`;
        return;
      }
      if (!again && c.offsetWidth === w) return;
      w = c.offsetWidth;
      c.style.height = `${tallest(c, items)}px`;
    };
    const onResize = () => fit(false);
    const onLayout = () => fit(true);
    fit(true);
    window.addEventListener("resize", onResize, { passive: true });
    phone.addEventListener("change", onLayout);
    return () => {
      window.removeEventListener("resize", onResize);
      phone.removeEventListener("change", onLayout);
    };
  }, [items]);

  useEffect(() => {
    moves.current = document.documentElement.classList.contains("motion-live");
    const win = root.current?.querySelector(".qa-window");
    if (!moves.current || !win || !matchMedia("(min-width: 1000px)").matches) return;
    let first = true;
    const io = new IntersectionObserver(
      (es) => {
        const e = es[0];
        if (first) {
          first = false;
          const r = e.boundingClientRect;
          if (r.top < innerHeight && r.bottom > 0) {
            io.disconnect();
            return;
          }
          setEntrance("waiting");
          return;
        }
        if (!e.isIntersecting) return;
        io.disconnect();
        setEntrance("in");
        const ex = list.current?.lastElementChild as HTMLElement | null;
        if (ex) arrive(ex, tile.current, 520);
      },
      { threshold: 0.3, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(win);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const m = moving.current;
    const el = list.current;
    if (!m || !el) return;
    moving.current = null;
    const ex = el.lastElementChild as HTMLElement | null;
    if (!ex) return;
    const moved = m.before - el.offsetTop;
    el.animate([{ transform: `translate3d(0,${moved}px,0)` }, { transform: "none" }], {
      duration: 680,
      easing: spring("text", "cubic-bezier(.2,.8,.2,1)"),
    });
    const end = arrive(ex, tile.current, 120);
    const t = setTimeout(() => {
      busy.current = false;
      setThread((all) => (all.length > KEEP ? all.slice(-KEEP) : all));
    }, Math.min(end, 1200));
    return () => clearTimeout(t);
  }, [thread]);

  const pick = useCallback(
    (i: number) => {
      if (busy.current || i === now) return;
      const said = { key: nextKey.current++, i };
      setNow(i);
      if (!moves.current) {
        setThread((t) => [...t, said].slice(-KEEP));
        return;
      }
      busy.current = true;
      moving.current = { before: list.current?.offsetTop ?? 0 };
      setThread((t) => [...t, said]);
    },
    [now],
  );

  const rising = entrance !== "rest";
  const shown = entrance === "in" ? " m-in" : "";
  return (
    <div className={`qa${chat ? " enhanced" : ""}`} data-layer="Questions A" id="questions" ref={root}>
      <div className="qa-left" data-layer="Ask">
        {intro}
        <Gap h={40} />
        <div className="qa-chips" data-layer="Questions">
          {items.map((item, i) =>
            chat ? (
              <button
                key={item.q}
                type="button"
                className={`qa-chip${i === now ? " on" : ""}${rising ? " m-rv" + shown : ""}`}
                style={rising ? ({ "--d": `${(0.3 + i * 0.045).toFixed(3)}s`, "--y": "16px" } as React.CSSProperties) : undefined}
                aria-pressed={i === now}
                onClick={() => pick(i)}
                data-layer={`Question: ${item.q}`}
              >
                <span className="qa-chip-face" data-layer="Face">
                  <span className="sans b24">{item.q}</span>
                </span>
              </button>
            ) : (
              <details
                key={item.q}
                name="home-faq"
                className={`qa-chip${i === now ? " on" : ""}`}
                open={narrow && i === 0}
                data-layer={`Question: ${item.q}`}
              >
                <summary className="qa-chip-face" data-layer="Face">
                  <span className="sans b24">{item.q}</span>
                </summary>
                <div className="qa-open" data-layer="Vyra answered">
                  <span className="qa-open-tile" aria-hidden="true">
                    <HomeImg k="c-tile" w={36} h={40} className="qa-tile" narrow="26px" />
                  </span>
                  <p className="qa-inline sans b24 ink">{item.lines.join(" ")}</p>
                </div>
              </details>
            ),
          )}
        </div>
      </div>
      <div
        className={`qa-window${rising ? " m-rv m-card" + shown : ""}`}
        style={rising ? ({ "--d": "0.1s", "--y": "64px" } as React.CSSProperties) : undefined}
        data-layer="Chat window"
        aria-live="polite"
      >
        <div className="qa-face" data-layer="Face">
          <div className="qa-who" data-layer="Who answers">
            <span ref={tile} className="qa-tile-at">
              <HomeImg k="c-tile" w={36} h={40} className="qa-tile" layer="Charm: tile" narrow="26px" />
            </span>
            <span className="sans b24 ink w500">Vyra</span>
          </div>
          <Gap h={18} />
          <div className="qa-rule" data-layer="Rule" />
          <div className={`qa-clip${thread.length > 2 ? " qa-clip-fade" : ""}`} ref={clip}>
            <div className="qa-thread" ref={list}>
              <Gap h={32} />
              {thread.map((s, n) => (
                <Fragment key={s.key}>
                  {n > 0 && <Gap h={24} />}
                  <Exchange item={items[s.i]} earlier={n < thread.length - 1} />
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
