import { unstable_cache } from "next/cache";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase";

/**
 * Everyone with a Vyra account: the public_user_count RPC, `count(*)` of public.users, which mirrors auth.users one to one.
 * Read at most once a minute and shared by the homepage and /api/creator-count. A failed read keeps the last count it had;
 * null only when no read has ever worked.
 */
const readUserCount = unstable_cache(
  async () => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/public_user_count`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: "{}",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`public_user_count: ${res.status}`);
    const count: unknown = await res.json();
    if (typeof count !== "number" || !Number.isInteger(count) || count < 0) throw new Error("public_user_count: not a count");
    return count;
  },
  ["public_user_count", SUPABASE_URL],
  { revalidate: 60 },
);

export async function fetchUserCount(): Promise<number | null> {
  try {
    return await readUserCount();
  } catch {
    return null;
  }
}
