import type { NextConfig } from "next";
import { promptOverrideRedirects } from "./src/lib/pseo/overrides";

const nextConfig: NextConfig = {
  images: {
    // The homepage's media lives in R2 (src/lib/home-media.ts). 90 is the homepage's pictures, 75 the default.
    remotePatterns: [new URL("https://pub-afda0198369e4e9d96b647ae8d8f963e.r2.dev/landing/**")],
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // The API launch link: usevyra.com/api opens the app's sign-up with the API path chosen. First, so the
      // bare domain gets it in one hop. Exact path only: /docs/api and anything under /api/ are untouched.
      { source: "/api", destination: "https://app.usevyra.com/signup?for=api", statusCode: 302 },
      // In-app links: usevyra.com/app/<path> opens a page in the phone apps (announcement buttons, pushes). Opened in a
      // browser (an app from before that page, a computer), the web app sends it on to the matching web page, or to the
      // store where it has none (marketing app v2/src/pages/AppLinkRedirect.tsx; the list is
      // v2/backend/config/appLinks.json). First, so the bare domain gets it in one hop; the query string is kept.
      { source: "/app", destination: "https://app.usevyra.com/app", statusCode: 302 },
      { source: "/app/:path*", destination: "https://app.usevyra.com/app/:path*", statusCode: 302 },
      // Canonical host is www. Make the bare-domain redirect permanent (308).
      {
        source: "/:path*",
        has: [{ type: "host", value: "usevyra.com" }],
        destination: "https://www.usevyra.com/:path*",
        permanent: true,
      },
      // The production *.vercel.app alias gets crawled as a duplicate site.
      // Preview URLs (vyra-landing-git-*) have different hosts and stay reachable.
      {
        source: "/:path*",
        has: [{ type: "host", value: "vyra-landing-eta.vercel.app" }],
        destination: "https://www.usevyra.com/:path*",
        permanent: true,
      },
      // Comparison posts moved out of the blog into /compare. Old URLs keep working.
      { source: "/blog/vyra-vs-capcut", destination: "/compare/vyra-vs-capcut", permanent: true },
      { source: "/blog/vyra-vs-descript", destination: "/compare/vyra-vs-descript", permanent: true },
      { source: "/blog/vyra-vs-veed", destination: "/compare/vyra-vs-veed", permanent: true },
      // Format × task prompt pairs that already have a hand-written page.
      ...promptOverrideRedirects(),
    ];
  },
};

export default nextConfig;
