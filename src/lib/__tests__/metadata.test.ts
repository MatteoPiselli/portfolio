import { getMetadata } from "@/lib/metadata";

describe("getMetadata", () => {
  it.each([
    ["fr", "/", /Développeur/],
    ["en", "/en", /developer/],
  ] as const)("donne le titre et les adresses de la page %s", (locale, canonical, title) => {
    const metadata = getMetadata(locale);
    expect(metadata.title).toMatch(title);
    expect(metadata.alternates).toEqual({
      canonical,
      languages: { fr: "/", en: "/en", "x-default": "/" },
    });
  });
});
