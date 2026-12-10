// Google's sign-in for the YouTube and Google Drive connectors returns here: the redirect URI on our own Google OAuth client
// (Google accepts redirect URIs only on a domain we verified). The browser goes straight on to Composio's OAuth callback with
// Google's query exactly as it came; Composio exchanges the code. Nothing is rendered, logged or cached here.
const COMPOSIO_CALLBACK = "https://backend.composio.dev/api/v3/toolkits/auth/callback";

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const query = new URL(request.url).search;
  return new Response(null, {
    status: 302,
    headers: {
      Location: `${COMPOSIO_CALLBACK}${query}`,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}
