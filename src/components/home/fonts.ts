import { Funnel_Sans, Google_Sans_Flex } from "next/font/google";

// The faces of the shared top pills (the homepage's and the blog's): Funnel Sans for the words, Google Sans Flex (rounded)
// for the logo and the buttons' words. The homepage's headings add Hedvig Letters Serif (home-fonts.ts), which only the
// homepage loads.
export const funnelSans = Funnel_Sans({ subsets: ["latin"], variable: "--font-funnel-sans", display: "swap" });
export const googleSansFlex = Google_Sans_Flex({
  subsets: ["latin"],
  axes: ["ROND"],
  variable: "--font-gsf",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: false,
});

/** The variables the shared top pills read. */
export const PILL_FONTS = `${funnelSans.variable} ${googleSansFlex.variable}`;
