import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/content";
import catalog from "@/content/mcp-tools.json";

type Tool = (typeof catalog.tools)[number];

export const metadata: Metadata = {
  title: "MCP Tools - Vyra Docs",
  description:
    "Every tool Vyra's MCP server gives Claude, ChatGPT, Codex, Cursor and other MCP clients, with what each one does and whether it only reads.",
  alternates: { canonical: `${SITE_URL}/docs/mcp/tools` },
};

const categories = [...new Set(catalog.tools.map((tool) => tool.category))];

export default function McpToolsPage() {
  const readOnly = catalog.tools.filter((tool) => tool.readOnly).length;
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
          <span className="text-[var(--foreground-subtle)]">/</span>
          <Link
            href="/docs/mcp"
            className="text-[13px] font-medium text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
          >
            MCP
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 pt-32 pb-24">
        <h1
          className="mb-3 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl"
          style={{ fontFamily: "'Cabinet Grotesk', sans-serif" }}
        >
          MCP Tools
        </h1>
        <div className="mb-12 space-y-3 text-[15px] leading-relaxed text-[var(--foreground-muted)]">
          <p>
            These are the {catalog.tools.length} tools Vyra&apos;s MCP server at{" "}
            <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-[13px]">https://api.usevyra.com/mcp</code>{" "}
            offers a connected AI client. They run on Vyra&apos;s servers against your own Vyra account, after you sign in
            and approve the client. {readOnly} of them only read. See{" "}
            <Link href="/docs/mcp" className="text-[var(--brand-blue)] underline underline-offset-2">
              MCP Server
            </Link>{" "}
            to connect a client.
          </p>
          <p>
            <Badge tone="read">Read-only</Badge> tools change nothing. <Badge tone="destructive">Destructive</Badge>{" "}
            tools can remove something or carry out an action you held for approval, and most clients ask you before they
            run one. <Badge tone="world">Outside Vyra</Badge> tools act on an account you connected, such as Instagram or
            YouTube. <Badge tone="account">Some accounts</Badge> tools appear only when their feature is on for your
            account.
          </p>
          <p>
            Your client fetches the current list, with each tool&apos;s full description and input schema, when it
            connects. This page shows the same names.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <section key={category}>
              <h2 className="mb-4 text-xl font-semibold text-[var(--foreground)]">{category}</h2>
              <div className="overflow-hidden rounded-xl border border-[var(--surface-border)] bg-white">
                {catalog.tools
                  .filter((tool) => tool.category === category)
                  .map((tool) => (
                    <ToolRow key={tool.name} tool={tool} />
                  ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 border-t border-[var(--surface-border)] pt-8">
          <Link
            href="/docs/mcp"
            className="text-[14px] text-[var(--foreground-subtle)] transition-colors hover:text-[var(--foreground-muted)]"
          >
            &larr; Back to MCP Server
          </Link>
        </div>
      </main>
    </>
  );
}

function ToolRow({ tool }: { tool: Tool }) {
  return (
    <div id={tool.name} className="scroll-mt-24 border-b border-[var(--surface-border)] px-5 py-4 last:border-b-0">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <code className="text-[14px] font-semibold text-[var(--foreground)]">{tool.name}</code>
        <span className="text-[13px] text-[var(--foreground-subtle)]">{tool.title}</span>
        {tool.readOnly && <Badge tone="read">Read-only</Badge>}
        {tool.destructive && <Badge tone="destructive">Destructive</Badge>}
        {tool.openWorld && <Badge tone="world">Outside Vyra</Badge>}
        {!tool.everyAccount && <Badge tone="account">Some accounts</Badge>}
      </div>
      <p className="text-[14px] leading-relaxed text-[var(--foreground-muted)]">{tool.summary}</p>
    </div>
  );
}

const badgeTones = {
  read: "border-emerald-200 bg-emerald-50 text-emerald-700",
  destructive: "border-red-200 bg-red-50 text-red-700",
  world: "border-amber-200 bg-amber-50 text-amber-800",
  account: "border-[var(--surface-border)] bg-[var(--surface)] text-[var(--foreground-muted)]",
};

function Badge({ tone, children }: { tone: keyof typeof badgeTones; children: React.ReactNode }) {
  return (
    <span className={`inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium ${badgeTones[tone]}`}>
      {children}
    </span>
  );
}
