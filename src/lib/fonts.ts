import { Fraunces, Inter } from "next/font/google";

// next/font must be called at module scope; shared so both root layouts (EN + IT) reuse one instance.
export const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});
