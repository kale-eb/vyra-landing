"use client";

import { useEffect } from "react";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase";
import { thousands } from "@/lib/user-count";

/**
 * Keeps every "115k" on the page current: the server renders the hourly count, this reads the live one once the page has
 * settled and every minute after (as the old homepage's LiveCount did) and writes it into each .live-k.
 */
export default function LiveK() {
  useEffect(() => {
    let alive = true;
    const read = async () => {
      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/public_user_count`, {
          method: "POST",
          headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
          body: "{}",
        });
        if (!res.ok) return;
        const n = await res.json();
        if (!alive || typeof n !== "number") return;
        const k = thousands(n);
        document.querySelectorAll<HTMLElement>(".live-k").forEach((el) => {
          if (el.textContent !== k) el.textContent = k;
        });
      } catch {
        // keep the server's number
      }
    };
    const first = window.setTimeout(read, 4000);
    const every = window.setInterval(read, 60_000);
    return () => {
      alive = false;
      window.clearTimeout(first);
      window.clearInterval(every);
    };
  }, []);
  return null;
}
