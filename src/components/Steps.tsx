"use client";

import LazyVideo from "./LazyVideo";
import Reveal from "./Reveal";

function UploadVisual() {
  const thumbs = [
    { src: "/images/art/art-1.jpg", cls: "left-[2%] top-[2%]", analyzed: true },
    { src: "/images/art/art-2.jpg", cls: "right-[2%] top-[2%]", analyzed: true },
    { src: "/images/art/art-5.jpg", cls: "left-[2%] top-[35%]", analyzed: false },
    { src: "/images/art/art-6.jpg", cls: "right-[2%] top-[35%]", analyzed: true },
  ];
  return (
    <div className="relative h-full w-full">
      {thumbs.map((t) => (
        <div key={t.src} className={`absolute w-[46%] ${t.cls}`}>
          <div className="relative aspect-video overflow-hidden rounded-xl ring-1 ring-black/5">
            <img src={t.src} alt="" className="h-full w-full object-cover" />
            {t.analyzed && (
              <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-medium text-white/85 backdrop-blur-sm">
                <svg width="7" height="7" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2z" />
                </svg>
                analyzed
              </span>
            )}
          </div>
        </div>
      ))}
      <div className="absolute bottom-[2%] left-1/2 w-[74%] -translate-x-1/2">
        <div className="rounded-xl border border-[var(--surface-border)] bg-white px-4 py-3 shadow-md shadow-black/[0.06]">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[var(--foreground-muted)]">IMG_7264.mov</span>
            <span className="text-[9px] text-[var(--foreground-subtle)]">uploading&hellip;</span>
          </div>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-black/[0.08]">
            <div
              className="h-full w-4/5 rounded-full bg-[var(--foreground)]/70"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function AskVisual() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[2%] right-[10%] top-[4%]">
        <div className="rounded-2xl rounded-tl-sm border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-3 shadow-md shadow-black/[0.05]">
          <p className="text-[13px] leading-relaxed text-[var(--foreground)]">
            Cut my clips to the beat and add captions
          </p>
        </div>
      </div>

      <div className="absolute left-[4%] top-[38%] flex flex-col gap-2">
        <p className="text-[12px] text-[var(--foreground-muted)]">
          On it. Watching your 9 clips now.
        </p>
        <p className="text-[12px] text-[var(--foreground-muted)]">
          Beat map ready. Cutting on the drops.
        </p>
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="h-1 w-1 rounded-full bg-[var(--foreground-subtle)]" />
          <span className="h-1 w-1 rounded-full bg-[var(--foreground-subtle)]" />
          <span className="h-1 w-1 rounded-full bg-[var(--foreground-subtle)]" />
        </div>
      </div>

      {/* Vyra cursor, FLORA-style collaborative pointer */}
      <div
        className="absolute right-[8%] top-[61%]"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="#4553ee">
          <path d="M4 2l16 7.6-7 2.2-3 6.8L4 2z" />
        </svg>
        <span className="ml-3 rounded-full bg-gradient-to-r from-[#2735b5] to-[#4553ee] px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-md">
          Vyra
        </span>
      </div>

      <div className="absolute bottom-[2%] left-[2%] right-[2%]">
        <div className="flex items-center gap-2 rounded-xl border border-[var(--surface-border)] bg-white px-3.5 py-2.5 shadow-sm">
          <span className="text-[13px] leading-none text-[var(--foreground-subtle)]">+</span>
          <span className="text-[12px] text-[var(--foreground-subtle)]">Ask anything...</span>
          <span className="ml-auto flex h-6 w-6 items-center justify-center rounded-full bg-[var(--foreground)]">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13" />
              <path d="M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function ExportVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-[86%] max-w-full">
        <div className="relative aspect-[9/16] h-full max-w-full overflow-hidden rounded-2xl bg-[#12111a] ring-1 ring-black/10">
          <LazyVideo
            src="https://pub-afda0198369e4e9d96b647ae8d8f963e.r2.dev/landing/sulan1.mp4"
            poster="/images/posters/sulan1.jpg"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="absolute right-[4%] top-[3%]">
        <span className="rounded-full bg-[var(--foreground)] px-3 py-1 text-[11px] font-semibold text-white shadow-lg">
          Export
        </span>
      </div>

      <div className="absolute bottom-[3%] left-1/2 w-max -translate-x-1/2">
        <div className="flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-white/85 px-3.5 py-1.5 shadow-md backdrop-blur-md">
          <span className="flex items-center gap-1 text-[11px] font-medium text-emerald-600">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
              <path d="M13 4.5L6.5 11L3 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Export ready
          </span>
          <span className="h-3 w-px bg-black/10" />
          <span className="text-[10px] text-[var(--foreground-subtle)]">
            TikTok &middot; Reels &middot; Shorts
          </span>
        </div>
      </div>
    </div>
  );
}

const STEPS = [
  {
    num: "01",
    title: "Upload",
    captionTitle: "Drop in raw footage",
    caption: "Vyra watches and understands every frame.",
    visual: <UploadVisual />,
  },
  {
    num: "02",
    title: "Ask",
    captionTitle: "Edit by talking",
    caption: "Editing is a conversation now. Say it, watch it happen.",
    visual: <AskVisual />,
  },
  {
    num: "03",
    title: "Export",
    captionTitle: "Export in one click",
    caption: "Or let your agent run the whole edit and export on its own.",
    visual: <ExportVisual />,
  },
];

export default function Steps() {
  return (
    <section className="relative px-6 py-20 md:py-24">
      <div className="mx-auto w-full max-w-md lg:max-w-6xl">
        <div className="grid gap-4 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal key={step.num} y={28} duration={0.45} delay={i * 0.06}>
              <div
                /* The visuals position their pieces in percentages, so the card
                   needs a real height on phones too - an auto-height card
                   collapsed them into each other. */
                className="relative flex h-[clamp(430px,64vh,500px)] flex-col overflow-hidden rounded-3xl border border-[var(--surface-border)] bg-white p-6 shadow-sm sm:p-7 md:h-[clamp(480px,62vh,560px)]"
              >
                <div className="relative flex items-baseline gap-2.5 pb-3 md:pb-4">
                  <span
                    className="font-display text-4xl text-[var(--foreground)]/[0.16] sm:text-5xl md:text-4xl lg:text-5xl"
                  >
                    {step.num}
                  </span>
                  <span
                    className="font-display text-4xl text-[var(--foreground)] sm:text-5xl md:text-4xl lg:text-5xl"
                  >
                    {step.title}
                  </span>
                </div>
                <div className="relative min-h-0 flex-1 py-3">
                  {step.visual}
                </div>
                <div className="relative pt-4 md:pt-5">
                  <p
                    className="text-[18px] font-semibold text-[var(--foreground)] md:text-[19px]"
                  >
                    {step.captionTitle}
                  </p>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--foreground-muted)]">
                    {step.caption}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
