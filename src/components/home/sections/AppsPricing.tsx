import Gap from "../Gap";
import Lines from "../Lines";
import Plate from "../Plate";
import HomeImg from "../HomeImg";
import { AssistantIcons } from "../icons";
import { homeMedia, HOME_IMAGES } from "@/lib/home-media";
import { APPS, PRICING, type Plan } from "../content";
import { AppChain } from "../phone/parts";

function PlanCard({ plan }: { plan: Plan }) {
  const fill = plan.cells * 14 - 2;
  return (
    <div className="plan" data-layer={`Plan: ${plan.name}`} style={{ "--base": plan.colors.base, "--top": plan.colors.top } as React.CSSProperties}>
      <div className="plan-face" data-layer="Face">
        <h3 className="serif s32 light" data-layer="Plan">
          {plan.name}
        </h3>
        <Gap h={8} />
        <div className="plan-for">
          <Lines as="p" lines={plan.forWhom} className="sans b24 dim" layer="Who it is for" />
        </div>
        <Gap h={28} />
        <p className="plan-price" data-layer="Price">
          <span className="serif s60 light">{plan.price}</span>
          <span className="sans b24 dim lh48">a month</span>
        </p>
        <Gap h={20} />
        <div className="meter" data-layer="Meter" aria-hidden="true">
          <div className="meter-fill" data-layer="Credits" style={{ width: fill, background: plan.colors.meter }}>
            {Array.from({ length: plan.cells }, (_, i) => (
              <span key={i} style={{ background: plan.colors.cell }} />
            ))}
          </div>
        </div>
        <Gap h={12} />
        <p className="lines sans b24 light" data-layer="Credits">
          <span className="ln">
            <strong className="w500">{plan.credits}</strong> credits{" "}
          </span>
          <span className="ln">a month</span>
        </p>
        <Gap h={24} />
        <ul className="plan-gets" data-layer="What you get">
          {[[plan.storage], [plan.export], ["1,000 exports", "a month"]].map((item) => (
            <li key={item[0]} className="plan-get" data-layer={item[0]}>
              <span className="check-slot">
                <HomeImg k={plan.check} w={22} h={22} className="check" />
              </span>
              <Lines lines={item} className="sans b24 light" layer="Item" />
            </li>
          ))}
        </ul>
        <Gap h={32} />
        <Plate label={plan.button} plate={plan.plate} w={231} h={56} tone={plan.tone} action={{ kind: "web" }} />
      </div>
    </div>
  );
}

/** 5 · The dark turn: the connectors on their chain, then pricing on a dark dither. */
export default function AppsPricing() {
  return (
    <section className="vs vs-apps" data-layer="5 Your apps and pricing">
      <div className="band band-in" aria-hidden="true" data-layer="Dither fade in">
        <div className="bleed" style={{ "--bg": `url(${homeMedia(HOME_IMAGES["dz-in-300"].path)})` } as React.CSSProperties} />
      </div>
      <div className="dark" data-layer="Dark ground">
        <div className="bleed bleed-dark" aria-hidden="true" />
        <div className="apps" data-layer="Apps" id="apps">
          <div className="apps-head" data-layer="Heading and sentence">
            <Lines as="h2" lines={APPS.heading} className="serif s60 light" layer="Heading" />
            <Gap h={24} />
            <Lines as="p" lines={APPS.sentence} className="sans b24 light" layer="One sentence" />
            <Gap h={28} />
            <p className="status sans b24 light" data-layer="Live now">
              <strong className="w500">Live now:</strong> {APPS.live}
            </p>
            <p className="status sans b24 light" data-layer="On your phone">
              <strong className="w500">On your phone:</strong> {APPS.phone}
            </p>
            <p className="status sans b24 dim" data-layer="Coming soon">
              <strong className="w500 light">Coming soon:</strong> {APPS.soon}
            </p>
          </div>
          <Gap h={32} />
          <HomeImg
            k="cd-chain-level-dk"
            w={1440}
            h={338}
            className="apps-chain"
            alt="Instagram, YouTube, Google Drive, Dropbox, Notion, TikTok, Facebook, Gmail and Shopify as candy charms on one chain"
            layer="The nine apps on one chain"
          />
          <AppChain />
        </div>
      </div>
      <div className="pricing-ground" data-layer="Pricing ground">
        <div className="bleed bleed-mist" aria-hidden="true" style={{ "--bg": `url(${homeMedia(HOME_IMAGES["dz-dark-mist-r8"].path)})` } as React.CSSProperties} data-layer="Dither mist" />
        <div className="plans-on-mist" data-layer="Plans on the mist">
          <Gap h={260} />
          <div className="pricing" data-layer="Pricing" id="pricing">
            <div className="pricing-head" data-layer="Heading">
              <h2 className="lines serif s60 light" data-layer="Heading">
                <span className="ln">{PRICING.heading}</span>
              </h2>
              <Gap h={20} />
              <Lines as="p" lines={PRICING.sentence} className="sans b24 dim" layer="One sentence" />
            </div>
            <Gap h={72} />
            <div className="groups" data-layer="Groups">
              <p className="group" data-layer="Group: Vyra AI">
                <span className="sans b24 light w500">{PRICING.groups[0].name}</span>
                <span className="sans b24 dim">{PRICING.groups[0].note}</span>
              </p>
              <p className="group" data-layer="Group: your own AI">
                <span className="sans b24 light w500">{PRICING.groups[1].name}</span>
                <AssistantIcons />
              </p>
            </div>
            <Gap h={20} />
            <div className="plans" data-layer="Plans">
              {PRICING.plans.map((p) => (
                <PlanCard key={p.name} plan={p} />
              ))}
            </div>
            <Gap h={48} />
            <p className="trial sans b24 dim" data-layer="Trial line">
              {PRICING.trial[0]}
              <strong className="w500 light">{PRICING.trial[1]}</strong>
              {PRICING.trial[2]}
            </p>
          </div>
          <Gap h={43} />
        </div>
      </div>
      <div className="band band-out" aria-hidden="true" data-layer="Dither fade out">
        <div className="bleed" style={{ "--bg": `url(${homeMedia(HOME_IMAGES["dz-out-300"].path)})` } as React.CSSProperties} />
      </div>
    </section>
  );
}
