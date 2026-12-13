"use client";

import { useRef, type ReactNode } from "react";
import { track } from "@vercel/analytics";
import { marketingAnalytics } from "@/lib/marketing-analytics";

export default function MobileFaq({ items, sourcePage }: { items: { q: string; answer: ReactNode }[]; sourcePage: string }) {
  const opened = useRef(new Set<string>());

  return (
    <section aria-labelledby="mobile-faq-heading" className="mt-12">
      <h2 id="mobile-faq-heading" className="mb-4">FAQ</h2>
      <div className="questions">
        {items.map((item) => (
          <details
            key={item.q}
            onToggle={(event) => {
              if (!event.currentTarget.open || opened.current.has(item.q)) return;
              opened.current.add(item.q);
              const properties = { source_page: sourcePage, question: item.q };
              track("FAQ opened", properties);
              void marketingAnalytics.capture("faq_opened", properties);
            }}
          >
            <summary>{item.q}</summary>
            {item.answer}
          </details>
        ))}
      </div>
    </section>
  );
}
