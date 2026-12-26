import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import type { Locale } from "@/i18n/config";
import { DEFAULT_THEME, themeInitScript } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  // Petits libellés seulement : inutile de la précharger sur le chemin critique
  preload: false,
});

interface RootDocumentProps {
  locale: Locale;
  children: ReactNode;
}

/** Document HTML commun aux layouts racine de chaque langue. */
export default function RootDocument({ locale, children }: RootDocumentProps) {
  return (
    <html
      lang={locale}
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
