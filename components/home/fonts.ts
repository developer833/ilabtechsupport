import { Bricolage_Grotesque, Instrument_Serif } from "next/font/google";

/** Display fonts used only below the home page hero (see .home-v2 in globals.css). */
export const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});
