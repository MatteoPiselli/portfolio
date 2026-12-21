import { projects } from "@/data/projects";
import { getMainLink, getProjectLinks } from "@/lib/projects";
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
  it("retourne les liens dans l'ordre front, back, code, site", () => {
    const links = getProjectLinks({
      ...baseProject,
      links: { site: "https://s", repo: "https://c", repoBack: "https://b", repoFront: "https://f" },
    });
    expect(links.map((link) => link.label)).toEqual(["Front", "Back", "Code", "Site"]);
  });

  it("ignore les liens absents", () => {
    expect(getProjectLinks(baseProject)).toEqual([]);
    expect(getProjectLinks({ ...baseProject, links: { site: "https://s" } })).toHaveLength(1);
  });

  it("affiche la vidéo sous le libellé Démo quand il n'y a pas de site", () => {
    const demo = { ...baseProject, links: { demo: "https://d" } };
    expect(getMainLink(demo)?.label).toBe("Démo");
    expect(getProjectLinks(demo).map((link) => link.label)).toEqual(["Démo"]);
    expect(getMainLink({ ...baseProject, links: { site: "https://s", demo: "https://d" } })?.label).toBe("Site");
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
