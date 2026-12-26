import { localePaths, type Locale } from "@/i18n/config";

/** Pour chaque langue affichée, l'autre langue proposée, écrite dans cette autre langue. */
const targets = {
  fr: { locale: "en", label: "EN", title: "EN: view this site in English" },
  en: { locale: "fr", label: "FR", title: "FR : voir ce site en français" },
} as const;

/** Lien simple : les deux langues ont leur propre layout racine, le changement recharge toujours la page. */
export default function LanguageSwitch({ locale }: { locale: Locale }) {
  const target = targets[locale];

  return (
    <a
      href={localePaths[target.locale]}
      hrefLang={target.locale}
      lang={target.locale}
      aria-label={target.title}
      title={target.title}
      className="icon-button font-mono text-[13px]"
    >
      {target.label}
    </a>
  );
}
