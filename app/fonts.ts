import localFont from "next/font/local";

// Satoshi (Fontshare). Two variable files cover every weight from 300 to 900:
// one for upright text, one for italic
export const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      weight: "300 900",
      style: "normal",
    },
    {
      path: "./fonts/Satoshi-VariableItalic.woff2",
      weight: "300 900",
      style: "italic",
    },
  ],
  display: "swap",
  // Exposes the font as a CSS variable so Tailwind can use it
  variable: "--font-satoshi",
});