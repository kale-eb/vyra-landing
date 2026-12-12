"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { trackLead } from "@/components/MetaPixel";
import { marketingAnalytics } from "@/lib/marketing-analytics";
import { appStoreLink, playStoreLink } from "@/lib/campaign";

// The homepage's calls to action are plain links (the plates), so one listener reports them the way the site's buttons do
// (WebSignupButton, MobileAppButton): Meta's lead, Vercel's event and PostHog's capture, with the page and the placement.
// The store links take the visit's campaign on the way out (lib/campaign), as MobileAppButton's do.
const EVENTS = {
  web: { lead: "Web signup click", event: "Web signup click", capture: "web_signup_clicked", store: null },
  ios: { lead: "iOS App Store click", event: "App Store click", capture: "app_store_clicked", store: "app_store" },
  android: { lead: "Google Play click", event: "Google Play click", capture: "play_store_clicked", store: "google_play" },
} as const;

export default function HomeCtas({ sourcePage = "/" }: { sourcePage?: string }) {
  useEffect(() => {
    const retag = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[data-cta]") : null;
      if (!link) return;
      if (link.dataset.cta === "ios") link.href = appStoreLink();
      if (link.dataset.cta === "android") link.href = playStoreLink();
    };
    const report = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[data-cta]") : null;
      const kind = link?.dataset.cta as keyof typeof EVENTS | undefined;
      if (!link || !kind || !(kind in EVENTS)) return;
      retag(event);
      const e = EVENTS[kind];
      const properties: Record<string, string> = { source_page: sourcePage, placement: link.dataset.placement ?? "header" };
      if (e.store) properties.store = e.store;
      // A blocked analytics provider must not interrupt the link or the others.
      try { trackLead(e.lead); } catch { /* navigation remains available */ }
      try { track(e.event, properties); } catch { /* analytics unavailable */ }
      void marketingAnalytics.capture(e.capture, properties);
    };
    document.addEventListener("pointerdown", retag, true);
    document.addEventListener("click", report, true);
    return () => {
      document.removeEventListener("pointerdown", retag, true);
      document.removeEventListener("click", report, true);
    };
  }, [sourcePage]);
  return null;
}
