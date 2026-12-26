import { projects } from "@/data/projects";
import { locales } from "@/i18n/config";
import { getMainLinks, getProjectLinks } from "@/lib/projects";
import type { Project } from "@/types";

const baseProject: Project = {
  slug: "test",
  title: "Test",
  image: { fr: "/test.png", en: "/test-en.png" },
  summary: { fr: "", en: "" },
  highlights: { fr: [], en: [] },
  stack: [],
  links: {},
  year: "2025",
};

describe("getProjectLinks", () => {
  it("retourne les liens dans l'ordre front, back, code, site, démo", () => {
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
    expect(links.map((link) => link.label)).toEqual(["Front", "Back", "Code", "Site", "Démo"]);
  });

  it("ignore les liens absents", () => {
    expect(getProjectLinks(baseProject, "fr")).toEqual([]);
    expect(getProjectLinks({ ...baseProject, links: { site: "https://s" } }, "fr")).toHaveLength(1);
  });
});

describe("getMainLinks", () => {
  const labels = (links: Project["links"]) =>
    getMainLinks({ ...baseProject, links }, "fr").map((link) => link.label);

  it("met en avant le site et la démo, sans les liens vers le code", () => {
    expect(labels({ repo: "https://c", site: "https://s", demo: { fr: "https://d", en: "https://d-en" } })).toEqual(["Site", "Démo"]);
    expect(labels({ demo: { fr: "https://d", en: "https://d-en" } })).toEqual(["Démo"]);
    expect(labels({ repo: "https://c" })).toEqual([]);
  });

  it("renvoie le libellé et la vidéo de la langue demandée", () => {
    const project = { ...baseProject, links: { demo: { fr: "https://d", en: "https://d-en" } } };
    expect(getMainLinks(project, "en")).toMatchObject([{ label: "Demo", href: "https://d-en" }]);
    const frenchOnly = { ...baseProject, links: { demo: { fr: "https://d" } } };
    expect(getMainLinks(frenchOnly, "en")).toMatchObject([{ label: "Demo", href: "https://d" }]);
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
