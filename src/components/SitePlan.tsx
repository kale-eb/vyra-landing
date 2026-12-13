import type { CSSProperties } from "react";
import type { Plan } from "@/content/pricing";
import { PRICING } from "./home/content";
import HomeImg from "./home/HomeImg";
import Plate from "./home/Plate";

/** Plan copy and order belong to /pricing. The homepage supplies the finish and artwork. */
export default function SitePlan({ plan, compact = false }: { plan: Plan; compact?: boolean }) {
  const face = PRICING.plans.find(({ name }) => name === plan.name) ?? PRICING.plans[0];
  const Heading = compact ? "p" : "h2";
  const includes = compact ? [plan.credits, plan.storage, plan.quality] : [plan.credits, plan.storage, plan.exports, plan.quality];
  return (
    <div
      className="site-plan"
      style={{ "--base": face.colors.base, "--top": face.colors.top } as CSSProperties}
    >
      <Heading className="font-display plan-title">{plan.name}</Heading>
      <p className="price">
        <span className="font-display">${plan.price}</span>
        <span>/mo</span>
      </p>
      {!compact && <p className="plan-description">{plan.ai}</p>}
      <ul>
        {includes.map((item) => (
          <li key={item}>
            <HomeImg k={face.check} w={18} h={18} narrow="18px" />
            {item}
          </li>
        ))}
      </ul>
      <Plate label="Start free" plate={face.plate} w={231} h={56} tone={face.tone} action={{ kind: "web" }} />
    </div>
  );
}
