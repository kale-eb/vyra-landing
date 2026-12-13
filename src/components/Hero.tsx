"use client";

import { useRef, useState } from "react";
import SitePlate from "./SitePlate";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import MobileAppButton from "./MobileAppButton";
import LiveCount from "./LiveCount";
import EditorMockup, { type ClientKey } from "./EditorMockup";

const CLIENTS: { key: ClientKey; label: string; logo: string | null }[] = [
  { key: "vyra", label: "Vyra AI", logo: null },
  { key: "claude", label: "Claude", logo: "/logos/claude.svg" },
  { key: "chatgpt", label: "ChatGPT", logo: "/logos/openai.svg" },
  { key: "mcp", label: "Any MCP Client", logo: "/logos/mcp.svg" },
];

// Biggest creators on Vyra, shown beside the user count. Creators trust what
// their peers use, so names + reach carry more than the raw number alone.
// Renders nothing until filled in.
const TOP_CREATORS: { name: string; handle: string; followers: string }[] = [];

export default function Hero({
  userCount = null,
  showMobileDownload = true,
}: {
  userCount?: number | null;
  showMobileDownload?: boolean;
}) {
  const storyRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  // The finished edit is visible immediately. Scroll adds a small lift and
  // moves the playhead without hiding the preview, conversation, or clips.
  const { scrollYProgress: storyScroll } = useScroll({
    target: storyRef,
    offset: ["start 0.55", "end start"],
  });
  const editorY = useTransform(storyScroll, [0, 1], [0, -12]);
  const editorScale = useTransform(storyScroll, [0, 1], [1, 1.015]);
  // Motion values update just the playhead style, without reconciling the
  // headline, buttons, videos and populated timeline on every scroll frame.
  const playheadLeft = useTransform(storyScroll, (v) =>
    `${4 + Math.min(1, Math.max(0, v)) * 74}%`
  );

  const [client, setClient] = useState<ClientKey>("vyra");

  return (
    <section className="relative flex flex-col items-center overflow-x-clip px-6">
      <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center text-center">
        <h1>
          <span className="block">Raw footage in.</span>
          <span className="block">Finished video out.</span>
        </h1>
        <p className="lead mb-7">
          {/* Three balanced lines on phones; the first two rejoin on desktop
              so it stays the original two-line subhead there. */}
          <span className="block">
            Describe your edit naturally.{" "}
            <span className="block md:inline">
              Get a finished draft in minutes.
            </span>
          </span>
          <span className="block">Every editing tool, one conversation.</span>
        </p>

        <div className="relative z-30 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <SitePlate label="Get started on web" />
          {showMobileDownload && <MobileAppButton placement="header" />}
        </div>

        <p className="mt-5 text-[15px] text-[var(--foreground-muted)]">
          Loved by{" "}
          <span className="font-bold text-[var(--foreground)]">
            <LiveCount initial={userCount} /> creators
          </span>
          {TOP_CREATORS.length > 0 && (
            <>
              {" "}including{" "}
              {TOP_CREATORS.map((c, i) => (
                <span key={c.handle}>
                  {i > 0 && (i === TOP_CREATORS.length - 1 ? ", and " : ", ")}
                  <span className="font-semibold text-[var(--foreground)]">{c.name}</span>{" "}
                  <span className="text-[var(--foreground-subtle)]">({c.followers})</span>
                </span>
              ))}
            </>
          )}
        </p>
      </div>

      {/* Hero visual, populated on the first render */}
      <div
        ref={storyRef}
        className="relative z-10 mx-auto mt-8 w-full max-w-5xl px-0 sm:px-4 md:mt-12"
      >
        <motion.div
          style={{
            y: reducedMotion ? 0 : editorY,
            scale: reducedMotion ? 1 : editorScale,
            backfaceVisibility: "hidden",
          }}
        >
          <div className="relative">
            <EditorMockup playheadLeft={reducedMotion ? "4%" : playheadLeft} client={client} />

            {/* Client switcher - swaps the editor preview above */}
            <div
              className="mt-4 flex flex-wrap items-center justify-center gap-1.5 px-4 text-[14px] md:mt-5 md:gap-2"
            >
              <span className="mr-0.5 w-full text-center text-[var(--foreground-subtle)] sm:w-auto sm:text-left md:mr-1">
                Edit with
              </span>
              {CLIENTS.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={client === c.key}
                  onClick={() => setClient(c.key)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-medium transition-all duration-200 md:px-3 ${
                    client === c.key
                      ? "border-[var(--brand-blue)]/50 bg-[var(--brand-blue)]/[0.06] text-[var(--brand-blue)]"
                      : "border-[var(--surface-border)] text-[var(--foreground-muted)] hover:border-[var(--surface-border-hover)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {c.logo && (
                    <Image src={c.logo} alt="" width={13} height={13} />
                  )}
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
      <div className="h-8 md:h-10" />
    </section>
  );
}
