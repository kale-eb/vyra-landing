import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";

/** The homepage's share picture (Dec 12): the new hero. A new name, so link previews that cached the old one fetch it afresh. */
const SHARE = {
  url: "/vyra-share-2026-12.jpg",
  secureUrl: "https://www.usevyra.com/vyra-share-2026-12.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
  alt: "Vyra, your personal content agent: its chat on an iPhone beside a keychain of charms",
};

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.usevyra.com",
    siteName: "Vyra",
    title: "Vyra - AI Video Editor",
    description:
      "Turn raw footage into finished videos in minutes. An AI editor that works with your footage, understands your content, and gives you full control.",
    images: [SHARE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vyra - AI Video Editor",
    description: "Turn raw footage into finished videos in minutes. AI-powered editing with full control.",
    images: [{ url: SHARE.url, alt: SHARE.alt, width: SHARE.width, height: SHARE.height }],
  },
};

export default function Home() {
  return <HomePage />;
}
