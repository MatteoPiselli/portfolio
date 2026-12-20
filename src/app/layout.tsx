import type { Metadata } from "next";
import type { ReactNode } from "react";
import { B612_Mono, Quattrocento_Sans } from "next/font/google";
import { site } from "@/data/site";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import "./globals.css";

const b612Mono = B612_Mono({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-b612-mono",
});

const quattrocento = Quattrocento_Sans({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-quattrocento",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fr"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${b612Mono.variable} ${quattrocento.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
