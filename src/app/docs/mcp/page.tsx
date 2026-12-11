import type { Metadata } from "next";
import Link from "next/link";
import { ClientTabs } from "./client-tabs";
import mcpTools from "@/content/mcp-tools.json";
import { SITE_URL } from "@/lib/content";
import { MCP_SETUP_VIDEO_URL, videoJsonLd } from "@/lib/video-metadata";

const setupVideo = videoJsonLd(MCP_SETUP_VIDEO_URL, {
  name: "Vyra MCP server setup walkthrough",
  description: "How to connect Claude Code, Codex, or any MCP-compatible agent to the Vyra video editor and start driving the timeline from chat.",
});

export const metadata: Metadata = {
  title: "MCP Server - Vyra Docs",
  description:
    "Connect Claude Code, Codex, or any MCP-compatible agent to control the Vyra video editor.",
  alternates: { canonical: `${SITE_URL}/docs/mcp` },
};

export default function McpDocsPage() {
  return (
    <>
      <nav className="fixed top-0 right-0 left-0 z-50 border-b border-[var(--surface-border)] bg-white/80 shadow-[0_1px_3px_rgba(0,0,0,0.04)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center gap-4 px-6">
          <Link
            href="/"
            className="text-[22px] font-extrabold tracking-tight text-[var(--foreground)]"
            style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
          >
            Vyra
          </Link>
          <span className="text-[var(--foreground-subtle)]">/</span>
          <Link
            href="/docs"
            className="text-[13px] font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
          >
            Docs
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <h1
          className="mb-3 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          MCP Server
        </h1>
        <p className="mb-12 text-[15px] leading-relaxed text-[var(--foreground-muted)]">
          Connect Claude, ChatGPT, Codex, Cursor, or any MCP-compatible agent to edit your Vyra projects.
          The agent can view your timeline, add media, edit properties, apply effects, export, and more. It
          works on Vyra&apos;s servers, so nothing needs to be open on your side, and every change shows up in
          the Vyra web and iPhone apps.
        </p>

        <div className="space-y-12 text-[15px] leading-[1.8] text-[var(--foreground-muted)]">
          {/* Setup */}
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[var(--foreground)]">
              Setup
            </h2>
            <p className="mb-4">
              Pick your client below. The first time you connect, your browser will open to
              authorize the agent with your Vyra account.
            </p>
            <div className="mb-2 overflow-hidden rounded-xl border border-[var(--surface-border)] shadow-sm">
              <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/NLVotJ3-Mng"
                  title="Vyra MCP server setup walkthrough"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
            <a
              href="https://www.youtube.com/watch?v=NLVotJ3-Mng"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-6 inline-block text-[13px] text-[var(--foreground-subtle)] underline underline-offset-2 hover:text-[var(--foreground-muted)]"
            >
              Watch on YouTube &rarr;
            </a>
            {setupVideo && <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(setupVideo),
              }}
            />}
            <ClientTabs />
          </section>

          {/* After connecting */}
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[var(--foreground)]">
              After Connecting
            </h2>
            <div className="space-y-4">
              <Step number={1} title="Pick a project">
                <p>
                  Ask the agent to list your projects or create a new one. Vyra&apos;s MCP server is headless, so
                  nothing needs to be open on your side. Each agent gets its own editing container on our servers,
                  and it keeps working with your laptop closed or your phone off.
                </p>
              </Step>
              <Step number={2} title="Start editing">
                <p>
                  Ask the agent to edit your video. It has{" "}
                  <Link href="/docs/mcp/tools" className="text-[var(--brand-blue)] underline underline-offset-2">
                    {mcpTools.tools.length} tools
                  </Link>{" "}
                  covering the full editing workflow, plus voiceover, image, sound effect, and music generation. It
                  can work on several projects at once.
                </p>
              </Step>
              <Step number={3} title="Review in the app">
                <p>
                  Every project the agent builds opens in the Vyra editor at{" "}
                  <a href="https://app.usevyra.com" className="text-[var(--brand-blue)] underline underline-offset-2">
                    app.usevyra.com
                  </a>{" "}
                  and in the iPhone app, so you can check it or make hand edits any time.
                </p>
              </Step>
            </div>
          </section>

          {/* What You Can Do */}
          <section>
            <details className="group rounded-xl border border-[var(--surface-border)] bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <h2 className="text-xl font-semibold text-[var(--foreground)]">
                  What You Can Do
                </h2>
                <ChevronDown />
              </summary>
              <div className="space-y-3 border-t border-[var(--surface-border)] p-5">
                <CapabilityGroup title="View & Search">
                  <li>Browse project assets and references</li>
                  <li>View timeline state, tracks, items, and timing</li>
                  <li>Search footage by visual content, transcript, location, or date</li>
                  <li>Capture screenshots of the canvas at any timestamp</li>
                  <li>Search stock media (Pexels, Unsplash)</li>
                </CapabilityGroup>
                <CapabilityGroup title="Edit & Build">
                  <li>Add video, audio, images to the timeline with trim control</li>
                  <li>Add text overlays, shapes, and styled captions</li>
                  <li>Edit properties - position, scale, opacity, volume, speed</li>
                  <li>Move, split, slip, clone, and delete timeline items</li>
                  <li>Set keyframes for animation</li>
                </CapabilityGroup>
                <CapabilityGroup title="Effects & Compositing">
                  <li>Apply and configure effects (color, stylize, distort)</li>
                  <li>Create and animate masks (rectangle, ellipse, pen tool)</li>
                  <li>AI-powered background removal</li>
                  <li>Build motion graphics with React/Remotion code</li>
                </CapabilityGroup>
                <CapabilityGroup title="Project & Assets">
                  <li>Read project template and style configuration</li>
                  <li>Add assets from your library or stock to a project</li>
                  <li>Manage markers and consolidate tracks</li>
                </CapabilityGroup>
                <p className="text-[13px] text-[var(--foreground-muted)]">
                  See every tool and what it does in{" "}
                  <Link href="/docs/mcp/tools" className="text-[var(--brand-blue)] underline underline-offset-2">
                    the MCP tool list
                  </Link>
                  .
                </p>
              </div>
            </details>
          </section>

          {/* Requirements */}
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[var(--foreground)]">
              Requirements
            </h2>
            <ul className="list-disc space-y-2 pl-6">
              <li>A Vyra account</li>
              <li>An MCP-compatible client (Claude Code, Claude Desktop, claude.ai, the Claude mobile app, ChatGPT, Codex, Cursor, etc.)</li>
              <li>Nothing open in your browser. The server is headless.</li>
            </ul>
          </section>

          {/* Managing Sessions */}
          <section>
            <h2 className="mb-4 text-xl font-semibold text-[var(--foreground)]">
              Managing Sessions
            </h2>
            <p>
              You can see connected agents and sign them all out from{" "}
              <a href="https://app.usevyra.com/settings" className="text-[var(--brand-blue)] underline underline-offset-2">
                Settings &rarr; External Agent
              </a>{" "}
              in the Vyra web app. A signed-out agent has to sign in and be approved again. You can also remove
              the Vyra connector in your AI client.
            </p>
          </section>

        </div>

        {/* Troubleshooting - visually separated as a "Stuck?" panel */}
        <section className="mt-16 border-t border-[var(--surface-border)] pt-12">
          <div className="mb-5 text-center">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground-subtle)]">
              Stuck?
            </p>
            <h2 className="text-xl font-semibold text-[var(--foreground)]">
              Troubleshooting
            </h2>
          </div>
          <div className="space-y-2 text-[15px] leading-[1.8] text-[var(--foreground-muted)]">
            <details className="group rounded-xl border border-[var(--surface-border)] bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                The agent asks you to open a browser tab
                <ChevronDown />
              </summary>
              <div className="border-t border-[var(--surface-border)] px-5 py-4 text-[13px] leading-relaxed text-[var(--foreground-muted)]">
                Your client is still using the old tool list from before the headless server. Refresh the tools
                list, reconnect the Vyra MCP connector, start a new session, and reload your AI app. Still stuck?
                Email{" "}
                <a href="mailto:support@usevyra.com" className="text-[var(--brand-blue)] underline underline-offset-2">
                  support@usevyra.com
                </a>
                .
              </div>
            </details>
            <details className="group rounded-xl border border-[var(--surface-border)] bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                Authentication fails
                <ChevronDown />
              </summary>
              <div className="border-t border-[var(--surface-border)] px-5 py-4 text-[13px] leading-relaxed text-[var(--foreground-muted)]">
                Try removing and re-adding the MCP server in your client. If using Claude
                Code, run{" "}
                <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[13px]">
                  claude mcp remove Vyra
                </code>{" "}
                then add it again.
              </div>
            </details>
            <details className="group rounded-xl border border-[var(--surface-border)] bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 text-[14px] font-semibold text-[var(--foreground)] [&::-webkit-details-marker]:hidden">
                Tools not appearing
                <ChevronDown />
              </summary>
              <div className="border-t border-[var(--surface-border)] px-5 py-4 text-[13px] leading-relaxed text-[var(--foreground-muted)]">
                Reconnect the MCP session. The tool list is fetched on initialization -
                if tools were updated, restart the connection.
              </div>
            </details>
          </div>
        </section>

        <div className="mt-16 border-t border-[var(--surface-border)] pt-8">
          <Link
            href="/docs"
            className="text-[14px] text-[var(--foreground-subtle)] transition-colors hover:text-[var(--foreground-muted)]"
          >
            &larr; Back to docs
          </Link>
        </div>
      </main>
    </>
  );
}

/* ── Sub-components ────────────────────────────────────────── */

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface)] text-[12px] font-bold text-[var(--foreground-muted)]">
        {number}
      </div>
      <div className="pt-0.5">
        <h3 className="mb-1.5 text-[15px] font-semibold text-[var(--foreground)]">
          {title}
        </h3>
        <div className="text-[14px] leading-relaxed text-[var(--foreground-muted)]">
          {children}
        </div>
      </div>
    </div>
  );
}

function CodeBlock({ children }: { children: React.ReactNode }) {
  return (
    <pre className="mt-2 overflow-x-auto rounded-lg border border-[var(--surface-border)] bg-[#1a1a2e] px-4 py-3 text-[13px] leading-relaxed text-[#e2e8f0]">
      <code>{children}</code>
    </pre>
  );
}

function CapabilityGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[var(--surface-border)] bg-white p-5">
      <h3 className="mb-3 text-[14px] font-semibold text-[var(--foreground)]">
        {title}
      </h3>
      <ul className="list-disc space-y-1.5 pl-5 text-[13px] text-[var(--foreground-muted)]">
        {children}
      </ul>
    </div>
  );
}

function ChevronDown() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-[var(--foreground-subtle)] transition-transform duration-200 group-open:rotate-180"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
