import { existsSync } from "node:fs";
import { join } from "node:path";
import { experienceCategories } from "@/data/experiences";
import { projects } from "@/data/projects";
import { navLinks, site } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { getDictionary } from "@/i18n/dictionaries";

type Pair = { path: string; fr: unknown; en: unknown };

/** Tous les champs `{ fr, en }` d'une donnée, avec leur chemin. */
function findLocalized(value: unknown, path: string): Pair[] {
  if (typeof value !== "object" || value === null) return [];
  if ("fr" in value && "en" in value) return [{ path, fr: value.fr, en: value.en }];
  return Object.entries(value).flatMap(([key, child]) => findLocalized(child, `${path}.${key}`));
}

/** Toutes les chaînes d'un contenu. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (typeof value === "object" && value !== null) return Object.values(value).flatMap(strings);
  return [];
}

const pairs = findLocalized({ site, navLinks, projects, experienceCategories, skillCategories }, "data");

describe("contenu dans les deux langues", () => {
  it.each(pairs)("$path est rempli en français et en anglais", ({ fr, en }) => {
    expect(strings(fr).every((text) => text.trim() !== "")).toBe(true);
    expect(strings(en).every((text) => text.trim() !== "")).toBe(true);
    expect(strings(en)).toHaveLength(strings(fr).length);
  });

  it("n'a pas de lettres accentuées dans les textes anglais", () => {
    const english = [...pairs.flatMap(({ en }) => strings(en)), ...strings(getDictionary("en"))];
    expect(english.filter((text) => /[à-ÿ]/i.test(text))).toEqual([]);
  });

  it("a un fichier pour chaque image de projet", () => {
    for (const path of projects.flatMap(({ image, logo }) => [logo, ...strings(image)])) {
      expect(existsSync(join(process.cwd(), "public", path))).toBe(true);
    }
  });
});
