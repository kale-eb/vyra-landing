import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/supabase";

/** Everyone with a Vyra account (the public_user_count RPC), refreshed hourly; null when it can't be read. */
export async function fetchUserCount(): Promise<number | null> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/public_user_count`, {
      method: "POST",
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" },
      body: "{}",
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const count = await res.json();
    return typeof count === "number" ? count : null;
  } catch {
    return null;
  }
}

/** "115k": the count in thousands, rounded down, as the homepage says it. The final's own figure stands in until it loads. */
export function thousands(count: number | null): string {
  return count != null && count >= 1000 ? `${Math.floor(count / 1000)}k` : "115k";
}
