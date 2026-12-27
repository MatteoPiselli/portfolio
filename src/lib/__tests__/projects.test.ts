import { projects } from "@/data/projects";
import { locales } from "@/i18n/config";
import { getProjectLinks } from "@/lib/projects";
import type { Project } from "@/types";

const baseProject: Project = {
  slug: "test",
  title: "Test",
  logo: "/test.webp",
  image: { fr: "/test.png", en: "/test-en.png" },
  summary: { fr: "", en: "" },
  highlights: { fr: [], en: [] },
  stack: [],
  links: {},
  year: "2025",
};

describe("getProjectLinks", () => {
  it("retourne les liens dans l'ordre démo, site, front, back, code", () => {
    const links = getProjectLinks({
      ...baseProject,
      links: {
        demo: { fr: "https://d", en: "https://d-en" },
        site: "https://s",
        repo: "https://c",
        repoBack: "https://b",
        repoFront: "https://f",
      },
    }, "fr");
    expect(links.map((link) => link.label)).toEqual(["Voir la démo", "Voir le site", "Code front", "Code back", "Voir le code"]);
  });

  it("ignore les liens absents", () => {
    expect(getProjectLinks(baseProject, "fr")).toEqual([]);
    expect(getProjectLinks({ ...baseProject, links: { site: "https://s" } }, "fr")).toHaveLength(1);
  });

  it("renvoie le libellé et la vidéo de la langue demandée", () => {
    const project = { ...baseProject, links: { demo: { fr: "https://d", en: "https://d-en" } } };
    expect(getProjectLinks(project, "en")).toEqual([{ label: "Watch the demo", href: "https://d-en" }]);
  });
});

describe("données des projets", () => {
  it("ont des slugs uniques", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("ont tous au moins un lien en https", () => {
    for (const locale of locales) {
      for (const project of projects) {
        const links = getProjectLinks(project, locale);
        expect(links.length).toBeGreaterThan(0);
        for (const { href } of links) expect(href).toMatch(/^https:\/\//);
      }
    }
  });
});
