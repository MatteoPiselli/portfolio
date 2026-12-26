import { render, screen, within } from "@testing-library/react";
import Skills from "@/components/sections/Skills";
import { skillCategories } from "@/data/skills";

describe("Skills", () => {
  it("affiche une carte par couche, dans l'ordre, avec son titre et sa description", () => {
    render(<Skills locale="fr" />);
    const headings = screen.getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(skillCategories.map((c) => c.name.fr));
    for (const { description } of skillCategories) {
      expect(screen.getByText(description.fr)).toBeInTheDocument();
    }
  });

  it("liste toutes les technos de chaque couche", () => {
    render(<Skills locale="fr" />);
    for (const { name, skills } of skillCategories) {
      const card = screen.getByRole("heading", { level: 3, name: name.fr }).closest("li")!;
      const items = within(card).getAllByRole("listitem");
      expect(items.map((li) => li.textContent)).toEqual(skills.map((s) => s.name));
    }
  });

  it("masque les éléments décoratifs aux lecteurs d'écran", () => {
    const { container } = render(<Skills locale="fr" />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThan(0);
    svgs.forEach((svg) => expect(svg.closest("[aria-hidden]")).not.toBeNull());
  });
});
