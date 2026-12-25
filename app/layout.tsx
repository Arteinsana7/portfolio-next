// import type { Metadata } from "next";
// import { Inter } from "next/font/google";

// import "./globals.css";
// import { ThemeProvider } from "./provider";
// import SmoothScroll from "@/components/ui/SmoothScroll";
// import CustomCursor from "@/components/ui/CustomCursor";



// const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "Eliana's Portfolio",
//   description: "Designeuse Digitale et Développeuse Créative",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="fr" suppressHydrationWarning>
//       <head>
//         <link rel="icon" href="/favicon.ico" sizes="any" />
//         <link rel="manifest" href="/site.web.manifest.json" />
//         <meta name="viewport" content="width=device-width, initial-scale=1" />
//         <meta name="theme-color" content="#ffffff" />
//       </head>
//       <body className={inter.className}>
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="dark"
//           enableSystem
//           disableTransitionOnChange
//         >
//           <SmoothScroll>{children}</SmoothScroll>
//           <CustomCursor />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }



import type { Metadata } from "next";

import "./globals.css";
import { ThemeProvider } from "./provider";
import SmoothScroll from "@/components/ui/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import { satoshi } from "./fonts";

export const metadata: Metadata = {
  title: "Eliana's Portfolio",
  description: "Designeuse Digitale et Développeuse Créative",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/site.web.manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      {/* className sets Satoshi as the page font; variable also exposes it as --font-satoshi for Tailwind later */}
      <body className={`${satoshi.variable} ${satoshi.className}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>{children}</SmoothScroll>
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}