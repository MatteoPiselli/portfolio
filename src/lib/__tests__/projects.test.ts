import { projects } from "@/data/projects";
import { getMainLinks, getProjectLinks } from "@/lib/projects";
import type { Project } from "@/types";

const baseProject: Project = {
  slug: "test",
  title: "Test",
  image: "/test.png",
  summary: "",
  highlights: [],
  stack: [],
  links: {},
  year: "2025",
};

describe("getProjectLinks", () => {
  it("retourne les liens dans l'ordre front, back, code, site, démo", () => {
    const links = getProjectLinks({
      ...baseProject,
      links: {
        demo: "https://d",
        site: "https://s",
        repo: "https://c",
        repoBack: "https://b",
        repoFront: "https://f",
      },
    });
    expect(links.map((link) => link.label)).toEqual(["Front", "Back", "Code", "Site", "Démo"]);
  });

  it("ignore les liens absents", () => {
    expect(getProjectLinks(baseProject)).toEqual([]);
    expect(getProjectLinks({ ...baseProject, links: { site: "https://s" } })).toHaveLength(1);
  });
});

describe("getMainLinks", () => {
  const labels = (links: Project["links"]) =>
    getMainLinks({ ...baseProject, links }).map((link) => link.label);

  it("met en avant le site et la démo, sans les liens vers le code", () => {
    expect(labels({ repo: "https://c", site: "https://s", demo: "https://d" })).toEqual(["Site", "Démo"]);
    expect(labels({ demo: "https://d" })).toEqual(["Démo"]);
    expect(labels({ repo: "https://c" })).toEqual([]);
  });
});

describe("données des projets", () => {
  it("ont des slugs uniques", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("ont tous au moins un lien en https", () => {
    for (const project of projects) {
      const links = getProjectLinks(project);
      expect(links.length).toBeGreaterThan(0);
      for (const { href } of links) expect(href).toMatch(/^https:\/\//);
    }
  });
});
