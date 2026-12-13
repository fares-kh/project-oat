import { Asap, Geist_Mono, Instrument_Serif } from "next/font/google";

export const asap = Asap({
  variable: "--font-asap",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Shared stack for Instrument Serif (use in CSS or className) */
export const instrumentSerifClassName = instrumentSerif.className;
