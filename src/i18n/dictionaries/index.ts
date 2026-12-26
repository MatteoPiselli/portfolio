import type { Locale, Localized } from "@/i18n/config";
import { en } from "./en";
import { fr, type Dictionary } from "./fr";

const dictionaries: Localized<Dictionary> = { fr, en };

/** Textes de l'interface dans la langue demandée. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
