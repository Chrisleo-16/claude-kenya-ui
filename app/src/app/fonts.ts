/**
 * The one place the site's font is chosen. Following designer Rico (@_heyrico), the whole site
 * uses Inter with two weights only: 400 for body copy and 500 for headings and emphasis,
 * and letter spacing of about -0.15px (-0.01em). No italics. Code keeps a system monospace stack.
 *
 * Every component reads --font-family-base (through the Tailwind font-sans, font-serif,
 * font-display and font-mono tokens in globals.css), so swapping the family is one edit here.
 * Inter is SIL Open Font Licence, self-hosted by next/font with a metric-matched fallback.
 */
import { Inter, Inter_Tight } from "next/font/google";

const base = Inter({ subsets: ["latin"], weight: ["400", "500"], style: ["normal"], variable: "--font-family-base", display: "swap" });

/** Inter Tight, weight 500 only, for the condensed all-caps poster headlines (font-poster). */
const poster = Inter_Tight({ subsets: ["latin"], weight: ["500"], style: ["normal"], variable: "--font-family-poster", display: "swap" });

/** Class names that define the font variable; set on <html> in layout.tsx. */
export const fontVariables = [base.variable, poster.variable].join(" ");
