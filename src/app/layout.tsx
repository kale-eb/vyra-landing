import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import { PostHogInit } from "./posthog";
import MetaPixel from "@/components/MetaPixel";
import UtmCarry from "@/components/UtmCarry";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.usevyra.com"),
  verification: { google: "d4RYrl9eNXy1sRsvk1AqjqKIneHWBfawBFZsHF6f2TQ" },
  title: "Vyra: AI Video Editor That Edits Your Real Footage by Chat",
  description:
    "Turn raw footage into finished videos in minutes. An AI editor that works with your footage, understands your content, and gives you full control.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  keywords: [
    "AI video editor",
    "video editing",
    "AI editing",
    "automatic video editing",
    "video creator",
    "content creation",
    "video captions",
    "social media video",
  ],
  authors: [{ name: "Vyra" }],
  creator: "Vyra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.usevyra.com",
    siteName: "Vyra",
    title: "Vyra - AI Video Editor",
    description:
      "Turn raw footage into finished videos in minutes. An AI editor that works with your footage, understands your content, and gives you full control.",
    images: [
      {
        url: "/vyra-share-preview.jpg",
        secureUrl: "https://www.usevyra.com/vyra-share-preview.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Vyra - AI Video Editor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyra - AI Video Editor",
    description:
      "Turn raw footage into finished videos in minutes. AI-powered editing with full control.",
    images: ["/vyra-share-preview.jpg"],
  },
  alternates: { canonical: "https://www.usevyra.com" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Before anything paints: the homepage's zoom for this window (Sulan's final is a 1440 board drawn as if the window were 2016
// wide, live.js zoomFor in the lab; 1 below 1000 px, where the phone layout takes over) and whether the page moves (#still in
// the address, or Reduce Motion, keeps it still). The shared top pills read the zoom on the blog too.
const BOOT = `(function(){var d=document.documentElement;function f(){var w=d.clientWidth||innerWidth,t=Math.min(1,Math.max(0,(w-1000)/440)),s=t*t*(3-2*t),z=w<1000?1:Math.min(1,w/(1440+576*s));d.style.setProperty("--vh-zoom",z.toFixed(4));d.style.setProperty("--vw",w+"px")}f();addEventListener("resize",f);var m=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;d.classList.add(/still/.test(location.hash)||m?"motion-still":"motion-live")})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        {/* Cabinet Grotesk is self-hosted; @font-face lives in globals.css */}
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/CabinetGrotesk-Variable.woff2"
          crossOrigin="anonymous"
        />
        {/* Organization + WebSite JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Organization",
                "@id": "https://www.usevyra.com/#organization",
                name: "Vyra",
                alternateName: ["Vyra AI", "Vyra AI Video Editor", "usevyra"],
                // Vyra is also a place name in Gujarat; this keeps AI answers from mixing the two up.
                disambiguatingDescription:
                  "Vyra is an AI video editor company (Y Combinator F26) based in San Francisco, not the town of Vyara in Gujarat, India.",
                url: "https://www.usevyra.com",
                logo: { "@type": "ImageObject", url: "https://www.usevyra.com/vyra-logo.png" },
                sameAs: [
                  "https://www.ycombinator.com/companies/vyra",
                  "https://apps.apple.com/us/app/vyra-ai-video-editor/id6808889012",
                  "https://www.instagram.com/app.usevyra/",
                  "https://www.youtube.com/@VyraVideo",
                  "https://discord.com/invite/mFWxyvg4Nj",
                ],
                founder: [
                  { "@type": "Person", name: "Sulan Zhang", url: "https://www.usevyra.com/author/sulan" },
                  { "@type": "Person", name: "Caleb Pong", sameAs: ["https://www.linkedin.com/in/cjpong/"] },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://www.usevyra.com/#website",
                name: "Vyra",
                url: "https://www.usevyra.com",
                publisher: { "@id": "https://www.usevyra.com/#organization" },
              },
            ]),
          }}
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Vyra",
              image: "https://www.usevyra.com/vyra-share-preview.jpg",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Web, iOS 17 or later, Android",
              description:
                "AI-powered video editor that turns raw footage into finished videos in minutes.",
              url: "https://www.usevyra.com",
              downloadUrl: "https://apps.apple.com/us/app/vyra-ai-video-editor/id6808889012",
              publisher: { "@id": "https://www.usevyra.com/#organization" },
              // Plain facts AI answers keep getting wrong. Keep in step with src/content/pricing.ts.
              additionalProperty: [
                { "@type": "PropertyValue", name: "Free trial", value: "3-day free trial on the web app. The iPhone and Android apps offer a 3-day free trial of Vyra Plus or Pro" },
                { "@type": "PropertyValue", name: "Platforms", value: "Web browser (Mac, Windows), iPhone (App Store) and Android (Google Play)" },
                { "@type": "PropertyValue", name: "Edits", value: "The user's own footage. Vyra does not generate video" },
                { "@type": "PropertyValue", name: "AI", value: "Built-in AI chat, or Claude, ChatGPT, and Cursor over MCP" },
              ],
              offers: [
                {
                  "@type": "Offer",
                  price: "54",
                  priceCurrency: "USD",
                  name: "Vyra AI Starter",
                  description: "Built-in AI editor, 6,000 credits a month, 100 GB storage, 1,000 exports/month, 1440p",
                },
                {
                  "@type": "Offer",
                  price: "129",
                  priceCurrency: "USD",
                  name: "Vyra AI Pro",
                  description: "Built-in AI editor, 15,800 credits a month, 500 GB storage, 1,000 exports/month, 4K",
                },
                {
                  "@type": "Offer",
                  price: "24",
                  priceCurrency: "USD",
                  name: "MCP Starter",
                  description: "1,850 credits a month, 100 GB storage, 1,000 exports/month, 1440p",
                },
                {
                  "@type": "Offer",
                  price: "65",
                  priceCurrency: "USD",
                  name: "MCP Pro",
                  description: "7,300 credits a month, 500 GB storage, 1,000 exports/month, 4K",
                },
              ],
            }),
          }}
        />
        {/*
          Favente creator-recruitment embed. In the root layout's <head> so it
          loads after page load and browser idle on every page; the button renders where the
          #favente-recruit container exists (the home pricing section, via
          FaventeRecruit). data-email is empty because this marketing site has
          no signed-in session. Design tokens were measured from the rendered
          home page: white pricing-style card surface, #111111 text, solid
          #6490D0 pill CTAs, soft card shadows, Inter body type.
        */}
        <Script
          id="favente-recruit-loader"
          strategy="lazyOnload"
          src="https://api.favente.so/embed/vyra/init.js"
          data-mode="inline"
          data-container-id="favente-recruit"
          data-email=""
          data-accent="#6490D0"
          data-bg="#ffffff"
          data-ink="#111111"
          data-style="soft"
          data-btn="solid"
          data-radius="pill"
          data-shadow="soft"
          data-font="inherit"
        />
      </head>
      <body className={`${inter.variable} ${instrumentSerif.variable} antialiased`}>
        {children}
        <Analytics />
        <PostHogInit />
        <UtmCarry />
        <Suspense fallback={null}>
          <MetaPixel />
        </Suspense>
      </body>
    </html>
  );
}
