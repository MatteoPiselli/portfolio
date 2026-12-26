import type { Metadata } from "next";
import { site } from "@/data/site";
import { localePaths, type Locale } from "@/i18n/config";

/** Métadonnées SEO d'une langue, avec le lien vers sa traduction (`hreflang`). */
export function getMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: site.title[locale],
    description: site.description[locale],
    robots: { index: true, follow: true },
    alternates: {
      canonical: localePaths[locale],
      languages: { ...localePaths, "x-default": localePaths.fr },
    },
  };
}
