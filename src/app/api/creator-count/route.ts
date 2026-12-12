import { fetchUserCount } from "@/lib/user-count";

/** The homepage's live count (client/LiveK.tsx) and nothing else: `{"count": 115901}`, cached for a minute. */
export const revalidate = 60;

export async function GET() {
  return Response.json({ count: await fetchUserCount() });
}
