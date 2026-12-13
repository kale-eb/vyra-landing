import Link from "next/link";
import Reveal from "./Reveal";
import FaventeRecruit from "./FaventeRecruit";
import SitePlan from "./SitePlan";
import { PLANS } from "@/content/pricing";

export default function Pricing() {
  const groups = [
    { key: "mcp", label: "Bring your own AI", note: "For people who already pay for Claude, ChatGPT, or Cursor." },
    { key: "vyra-ai", label: "Vyra AI", note: "Everything in one app. No other subscription needed." },
  ] as const;

  return (
    <section id="pricing" className="relative scroll-mt-20 px-6 py-20 md:py-28">
      <div className="relative mx-auto max-w-6xl">
        <Reveal y={24} blur={8} className="mb-12 text-center">
          <h2 className="mb-5 text-4xl font-bold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Simple <span className="serif-italic font-normal">pricing</span>
          </h2>
          <p className="mx-auto max-w-lg text-[16px] leading-relaxed text-[var(--foreground-muted)] md:text-[17px]">
            3-day free trial. Bring the AI you already pay for, or use ours.
          </p>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-5">
          {groups.map((g) => (
            <Reveal key={g.key} y={24} blur={8}>
              <div className="web-plan-group">
                <h3 className="text-[15px] font-semibold text-[var(--foreground)]">{g.label}</h3>
                <p className="mt-1 mb-6 text-[13px] text-[var(--foreground-muted)]">{g.note}</p>
                <div className="plan-grid">
                  {PLANS.filter((p) => p.group === g.key).map((p) => (
                    <SitePlan key={p.name} plan={p} compact />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-[13px] text-[var(--foreground-subtle)]">
          All plans include 1,000 exports a month.{" "}
          <Link href="/pricing" className="underline underline-offset-2 hover:text-[var(--foreground)]">
            Plan details and FAQ
          </Link>
        </p>

        <FaventeRecruit />
      </div>
    </section>
  );
}
