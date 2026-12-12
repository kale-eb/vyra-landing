import { Hedvig_Letters_Serif } from "next/font/google";
import { PILL_FONTS } from "./fonts";

// The final's headings (Sulan, Dec 11: "Okay, we like the Hedvig font"): Hedvig Letters Serif, its optical size held at 24.
export const hedvig = Hedvig_Letters_Serif({ subsets: ["latin"], axes: ["opsz"], variable: "--font-hedvig", display: "swap" });

/** The variables the homepage reads. */
export const HOME_FONTS = `${hedvig.variable} ${PILL_FONTS}`;
