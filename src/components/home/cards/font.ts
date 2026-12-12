import { Nunito } from "next/font/google";

/** The weights the cards draw: 400 for the chat, 600 to 800 for the editor's labels and the shelf's tags. */
export const NUNITO_WEIGHTS = [400, 600, 700, 800] as const;

/**
 * The cards' face (the iPhone app's chat font). Not preloaded: the cards load after the page is up, and a page that keeps
 * the stills (Reduce Motion) never needs it.
 */
export const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
  preload: false,
});
