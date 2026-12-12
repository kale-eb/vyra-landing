import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { SHARE_IMAGE, SHARE_IMAGE_TWITTER } from "@/lib/share-image";

const SHARE_TITLE = "Vyra: your personal content agent";

/** Rebuilt every minute, so the creator count the page is served with is at most a minute or two old. */
export const revalidate = 60;

export const metadata: Metadata = {
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.usevyra.com",
    siteName: "Vyra",
    title: SHARE_TITLE,
    description:
      "A whole content team that lives in one chat. Vyra watches what's working, edits the whole video from your own footage and posts when you say so",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: "A whole content team that lives in one chat: ideas, edits and posts from your own footage",
    images: [SHARE_IMAGE_TWITTER],
  },
};

export default function Home() {
  return <HomePage />;
}
