export const locales = ["fr", "en"] as const;

export type Locale = (typeof locales)[number];

/** Une valeur par langue : oublier une traduction est une erreur de type. */
export type Localized<T = string> = Record<Locale, T>;

/** Adresse de la page dans chaque langue. */
export const localePaths = { fr: "/", en: "/en" } as const satisfies Localized;
