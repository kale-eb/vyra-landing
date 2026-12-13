import { createEngine, FREE, CURVES, duration, easing, done, type Engine } from "./engine";
import { mountApps } from "./apps";

// What moves where on the homepage (the lab's live.js, page A). The first screen comes in with the first paint (home.css);
// from here on each section plays as it scrolls in:
//   talk       each question is sent, the charm floats in beside the answer, the line is written out, the charm does its thing
//   jobs       the card comes up, its charm pops up over the words, then does its thing
//   library    the tile hops up, the words, then the card
//   apps       the chain is hung (apps.ts)
//   reviews    the cards come up across the wall, the corner charms pop on, the follow buttons hop under the pointer
//   pricing    the plans come up one after another, each meter fills
//   closing    the five charms fall into the dock one by one, then turn in a wave; the dock swells under the pointer
// No card, window or row ever turns on an angle; charms may (they are charms).
// The phone layout plays the same (startHomeMotion with phone; engine.ts): its own chains (phone/PhoneMotion) stand in for
// the board's, it has no plans to bring in, and of the reviews only the five it shows come up (the rest open with See more).

const q = (root: ParentNode, layer: string) => root.querySelector<HTMLElement>(`[data-layer="${layer}"]`);
const kids = (el: Element | null | undefined) => (el ? Array.from(el.children) : []);
const charmImg = (root: Element | null | undefined) => root?.querySelector<HTMLImageElement>(".charm-pic > img") ?? null;

function talk(m: Engine, s: HTMLElement) {
  // one thing after another, the way a conversation goes; whatever comes into view takes everything above it along first, and
  // while more steps wait (a fast scroll) the beat drops so the thread keeps up with the page
  const AHEAD = "0px 0px 4% 0px";
  let turn = Promise.resolve();
  let pending = 0;
  const next = (fn: () => void, beat: number) => {
    pending++;
    turn = turn.then(() => {
      pending--;
      fn();
      return m.pause(pending ? Math.min(beat, 170) : beat);
    });
  };
  const steps: { fn: () => void; beat: number }[] = [];
  let queued = 0;
  const step = (el: Element, at: number, fn: () => void, beat: number) => {
    if (m.inView(el)) return;
    const i = steps.push({ fn, beat }) - 1;
    m.when(el, () => {
      while (queued <= i) {
        const st = steps[queued++];
        next(st.fn, st.beat);
      }
    }, at, AHEAD);
  };
  const head = s.querySelector<HTMLElement>(".talk-head");
  if (head && !m.inView(head)) {
    const img = charmImg(head);
    const go = m.lift(m.linesOf(head.querySelector("h2")), { delay: 0.22 });
    const b = img ? m.charm(img, FREE) : null;
    if (b) {
      b.el.classList.add("m-wait");
      m.hoverTurn(b);
    }
    step(head, 0.25, () => {
      go();
      if (b) void m.popIn(b, 0, 34).then(() => m.pause(140)).then(() => m.act(b));
    }, 280);
  }
  const card = { dur: duration("card", 800), ease: easing("card", "cubic-bezier(.2,.9,.25,1.1)") };
  s.querySelectorAll<HTMLElement>(".exchange").forEach((ex) => {
    if (m.inView(ex)) return;
    const you = q(ex, "You asked");
    const img = charmImg(ex.querySelector(".reply-charm"));
    const reply = ex.querySelector<HTMLElement>(".reply");
    const b = img ? m.charm(img, FREE) : null;
    if (you) {
      you.classList.add("m-wait");
      you.style.transformOrigin = "100% 100%";
    }
    if (b) {
      b.el.classList.add("m-wait");
      m.hoverTurn(b);
    }
    if (reply) reply.style.clipPath = "inset(0 100% 0 0)";
    step(ex, 0.1, async () => {
      if (you) {
        you.classList.remove("m-wait");
        you.animate(
          [{ transform: "translate3d(34px,14px,0) scale(.9)", opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }],
          { duration: CURVES ? card.dur * 0.6 : 480, easing: card.ease, fill: "backwards" },
        );
      }
      await m.pause(170);
      if (b) void m.popIn(b, 0, -26);
      await m.pause(110);
      if (reply) {
        await done(
          reply.animate([{ clipPath: "inset(0 100% 0 0)", opacity: 0.35 }, { clipPath: "inset(0 0% 0 0)", opacity: 1 }], {
            duration: 460,
            easing: "cubic-bezier(.35,.55,.2,1)",
            fill: "forwards",
          }),
        );
        reply.style.clipPath = "";
        reply.getAnimations().forEach((a) => a.cancel());
      }
      if (b) m.act(b);
    }, 420);
  });
  const cta = q(s, "Call to action");
  if (cta) {
    cta.dataset.own = "1";
    step(cta, 0.3, m.rise(kids(q(cta, "Buttons")), { step: 0.07, y: 16 }), 0);
  }
}

function jobs(m: Engine, s: HTMLElement) {
  s.querySelectorAll<HTMLElement>(".job").forEach((job) => {
    if (m.inView(job)) return;
    const words = job.querySelector(".job-words");
    const goCard = m.rise([job.querySelector(".job-card")], { y: 80, card: true });
    const goHead = m.lift(m.linesOf(words?.querySelector("h2")), { delay: 0.16, step: 0.09 });
    const goLine = m.rise(m.linesOf(q(job, "One sentence")), { delay: 0.32, step: 0.06, y: 18 });
    const img = charmImg(words);
    const b = img ? m.charm(img, FREE) : null;
    if (b) {
      b.el.classList.add("m-wait");
      m.hoverTurn(b);
    }
    m.when(job, () => {
      goCard();
      goHead();
      goLine();
      if (b) void m.popIn(b, 120, 30).then(() => m.pause(80)).then(() => m.act(b));
    }, 0.22);
  });
}

function library(m: Engine, s: HTMLElement) {
  const hs = s.querySelector<HTMLElement>(".lib-head");
  if (hs && !m.inView(hs)) {
    const title = hs.querySelector(".lib-title");
    const goHead = m.lift(m.linesOf(title?.querySelector("h2")), { delay: 0.2 });
    const goLine = m.rise(m.linesOf(q(hs, "One sentence")), { delay: 0.34, step: 0.06, y: 18 });
    const img = charmImg(title);
    const b = img ? m.charm(img, FREE) : null;
    if (b) {
      b.el.classList.add("m-wait");
      m.hoverTurn(b);
    }
    m.when(hs, () => {
      goHead();
      goLine();
      if (b) void m.popIn(b, 0, 28).then(() => m.act(b));
    }, 0.4);
  }
  const card = s.querySelector(".lib-card");
  m.when(card, m.rise([card], { y: 80, card: true }), 0.15);
}

function appsHead(m: Engine, apps: HTMLElement) {
  const hs = apps.querySelector<HTMLElement>(".apps-head");
  if (!hs || m.inView(hs)) return;
  const goHead = m.lift(m.linesOf(q(hs, "Heading")));
  const goSub = m.rise([q(hs, "One sentence"), q(hs, "Live now"), q(hs, "On your phone"), q(hs, "Coming soon")], { delay: 0.2, step: 0.1, y: 18 });
  m.when(hs, () => {
    goHead();
    goSub();
  }, 0.4);
}

function reviews(m: Engine, s: HTMLElement) {
  const top = s.querySelector<HTMLElement>(".rv-top");
  if (top && !m.inView(top)) {
    const goHead = m.lift(m.linesOf(top.querySelector("h2")));
    const proof = top.querySelector(".rv-proof");
    const faces = Array.from(top.querySelectorAll<HTMLElement>(".faces > .face-at")).map((f) => new m.Body(f, { ks: 320, cs: 13 }));
    faces.forEach((f) => f.el.classList.add("m-wait"));
    const goOthers = m.rise(kids(proof).filter((k) => !k.classList.contains("faces") && !k.classList.contains("gap-h")), { delay: 0.4, step: 0.06, y: 14 });
    m.when(top, () => {
      goHead();
      goOthers();
      faces.forEach((f, i) => void m.popIn(f, 160 + i * 70, 12));
    }, 0.5);
  }
  // the cards stand in three columns: the stagger goes by where a card stands across the wall, left to right (on a phone, in
  // one column, only the five it shows: phone/ReviewsMore opens the rest)
  const cards = Array.from(s.querySelectorAll<HTMLElement>(m.phone ? ".rv[data-ph]" : ".rv"));
  const lefts = [...new Set(cards.map((c) => Math.round(c.getBoundingClientRect().left)))].sort((a, b) => a - b);
  cards.forEach((card) => {
    const go = m.rise([card], { delay: lefts.indexOf(Math.round(card.getBoundingClientRect().left)) * 0.09, y: 64, card: true });
    m.when(card, go, 0.12);
  });
  // the follow buttons hop under the pointer; the whole top row of a card wakes its button
  const hop = (b: InstanceType<Engine["Body"]>) => b.kick("y", -70).kick("sx", 0.9).kick("sy", -0.9);
  const follows = new Map<Element, InstanceType<Engine["Body"]>>();
  s.querySelectorAll<HTMLElement>(".rv-follow").forEach((f) => {
    const b = new m.Body(f, { turn: false, ks: 420, cs: 15 });
    follows.set(f, b);
    const row = f.closest<HTMLElement>(".rv-head:not(.rv-head-many)") ?? f;
    m.on(row, "pointerenter", () => hop(b));
  });
  s.querySelectorAll<HTMLElement>(".rv-head-many > .rv-who").forEach((w) => {
    const b = follows.get(w.parentElement?.querySelector(".rv-follow") as Element);
    if (b) m.on(w, "pointerenter", () => hop(b));
  });
  s.querySelectorAll<HTMLElement>(".rv-corner").forEach((c) => {
    const img = charmImg(c);
    if (!img || m.inView(c)) return;
    const b = m.charm(img, { lean: 7, drift: 0.03 });
    b.el.classList.add("m-wait");
    m.when(c, () => void m.popIn(b, 380, 22).then(() => m.act(b, 0.8)), 0.9);
    m.on(img, "pointerenter", () => b.kick("y", -120).kick("sx", 1).kick("sy", -1));
  });
}

function pricing(m: Engine, p: HTMLElement) {
  const head = p.querySelector<HTMLElement>(".pricing-head");
  if (head && !m.inView(head)) {
    const goHead = m.lift(m.linesOf(head.querySelector("h2")));
    const goLine = m.rise(m.linesOf(q(head, "One sentence")), { delay: 0.16, step: 0.06, y: 18 });
    m.when(head, () => {
      goHead();
      goLine();
    }, 0.5);
  }
  const groups = p.querySelector(".groups");
  m.when(groups, m.rise(kids(groups), { step: 0.1, y: 16 }), 0.5);
  const cardEase = easing("card", "cubic-bezier(.3,.6,.2,1)");
  p.querySelectorAll<HTMLElement>(".plan").forEach((plan, i) => {
    plan.classList.add("m-keycap");
    if (m.inView(plan)) return;
    const go = m.rise([plan], { delay: i * 0.085, y: 64, card: true });
    const bar = plan.querySelector<HTMLElement>(".meter-fill");
    if (bar) bar.style.clipPath = "inset(0 100% 0 0 round 999px)";
    m.when(plan, () => {
      go();
      if (!bar) return;
      void done(
        bar.animate([{ clipPath: "inset(0 100% 0 0 round 999px)" }, { clipPath: "inset(0 0% 0 0 round 999px)" }], {
          duration: 1150,
          delay: 560 + i * 90,
          easing: cardEase,
          fill: "forwards",
        }),
      ).then(() => {
        bar.style.clipPath = "";
        bar.getAnimations().forEach((a) => a.cancel());
      });
    }, 0.2);
  });
  const trial = p.querySelector(".trial");
  m.when(trial, m.rise([trial], { y: 16 }), 0.8);
}

function closing(m: Engine, get: HTMLElement) {
  const head = get.querySelector<HTMLElement>(".the-call h2");
  m.when(head, m.lift(m.linesOf(head)), 0.6);
  const btns = get.querySelector(".the-call > .cta-row");
  // on a phone the web's small link under the stores comes up after them (it is not drawn on the board)
  const goBtns = m.rise([...kids(btns), get.querySelector(".the-call > .ph-web")], { step: 0.08, y: 18 });
  const dock = get.querySelector<HTMLElement>(".dock");
  if (dock && !m.inView(dock)) dockIn(m, dock, goBtns);
  else m.when(btns, goBtns, 0.6);
  const grid = get.querySelector(".foot-links");
  m.when(grid, m.rise(kids(grid), { step: 0.07, y: 24 }), 0.25);
  const name = get.querySelector(".the-name");
  m.when(name, m.rise([name], { y: 80, card: true, fd: 1 }), 0.2);
  // the page's last line: no bottom margin, or at the page's zoom it never gets far enough into view
  const foot = get.querySelector(".foot-row");
  m.when(foot, m.rise([foot], { fade: true, fd: 0.9 }), 0.5, "0px");
}

/** The five charms fall into the dock one after another, bounce, then turn in a wave; under the pointer the dock swells. */
function dockIn(m: Engine, dock: HTMLElement, goBtns: () => void) {
  dock.style.position = "relative";
  const items = Array.from(dock.querySelectorAll<HTMLImageElement>(".charm-pic > img")).map((img) => {
    const b = m.charm(img, { k: 230, c: 19, ks: 260, cs: 17 });
    b.el.classList.add("m-wait");
    m.turner(img);
    m.on(b.el, "click", () => void m.spin(img));
    return { img, b };
  });
  let landed = false;
  m.when(dock, () => {
    dock.style.overflow = "hidden";
    const ends = items.map((x, i) => m.dropIn(x.b, 160 + i * 140, 190));
    m.later(goBtns, 160 + items.length * 140 + 300);
    void Promise.all(ends).then(() => m.pause(200)).then(() => {
      dock.style.overflow = "";
      landed = true;
      items.forEach((x, i) =>
        m.later(() => {
          x.b.kick("y", -120);
          void m.spin(x.img, 1050);
        }, i * 140),
      );
    });
  }, 0.45);
  m.on(dock, "pointermove", (e: PointerEvent) => {
    if (!landed || e.pointerType === "touch") return;
    items.forEach(({ img, b }) => {
      const r = img.getBoundingClientRect();
      const d = (e.clientX - (r.left + r.width / 2)) / (120 * m.zoom());
      const sc = 1 + 0.26 * Math.exp(-d * d);
      b.aim("s", sc);
      b.aim("y", -(sc - 1) * 46);
    });
  }, { passive: true });
  m.on(dock, "pointerleave", () => items.forEach(({ b }) => {
    b.aim("s", 1);
    b.aim("y", 0);
  }));
}

/** The calls to action after the library and the reviews come up like the hero's when they scroll in. */
function ctas(m: Engine, root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-layer="Call to action"]').forEach((row) => {
    if (row.dataset.own) return;
    m.when(row, m.rise(kids(q(row, "Buttons")), { step: 0.07, y: 16 }), 0.6);
  });
}

/** Starts the homepage's motion on the board under root (phone: the phone layout's page); returns what stops it. */
export function startHomeMotion(root: HTMLElement, o: { phone?: boolean } = {}) {
  const phone = !!o.phone;
  const m = createEngine({ phone });
  const safely = (name: string, fn: () => void) => {
    try {
      fn();
    } catch (e) {
      console.warn(`home motion: ${name} did not start`, e);
    }
  };
  const section = (cls: string) => root.querySelector<HTMLElement>(`.${cls}`);
  const s2 = section("vs-talk");
  const s3 = section("vs-jobs");
  const s4 = section("vs-library");
  const apps = root.querySelector<HTMLElement>("#apps");
  const s6 = section("vs-reviews");
  const pr = root.querySelector<HTMLElement>("#pricing");
  const get = root.querySelector<HTMLElement>("#get");
  if (s2) safely("talk", () => talk(m, s2));
  if (s3) safely("jobs", () => jobs(m, s3));
  if (s4) safely("library", () => library(m, s4));
  if (apps)
    safely("apps", () => {
      appsHead(m, apps);
      if (!phone) mountApps(m, apps);
    });
  if (s6) safely("reviews", () => reviews(m, s6));
  if (pr && !phone) safely("pricing", () => pricing(m, pr));
  if (get) safely("closing", () => closing(m, get));
  safely("calls to action", () => ctas(m, root));
  return m.dispose;
}
