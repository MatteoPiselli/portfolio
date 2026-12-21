import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "@/components/sections/Projects";
import { projects } from "@/data/projects";

describe("Projects", () => {
  it("affiche une carte par projet", () => {
    render(<Projects />);
    for (const project of projects) {
      expect(screen.getByRole("heading", { name: project.title, level: 3 })).toBeInTheDocument();
    }
  });

  it("ouvre la modale du projet et la ferme avec le bouton", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(screen.getAllByRole("button", { name: /en savoir plus/i })[0]);

    const dialog = screen.getByRole("dialog", { name: projects[0].title });
    expect(dialog).toBeInTheDocument();
    expect(document.body).toHaveClass("overflow-hidden");

    await user.click(screen.getByRole("button", { name: "Fermer" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body).not.toHaveClass("overflow-hidden");
  });

  it("ferme la modale avec Échap", async () => {
    const user = userEvent.setup();
    render(<Projects />);

    await user.click(screen.getAllByRole("button", { name: /en savoir plus/i })[1]);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("affiche l'avertissement et l'équipe seulement pour les projets concernés", async () => {
    const user = userEvent.setup();
    render(<Projects />);
    const openProject = (title: string) => {
      const card = screen.getByRole("heading", { name: title, level: 3 }).closest("article")!;
      return user.click(within(card).getByRole("button", { name: /en savoir plus/i }));
    };

    await openProject("SummonerFinder.gg"); // avertissement, pas d'équipe
    expect(screen.getByText(/site non responsive/i)).toBeInTheDocument();
    expect(screen.queryByText(/^Développeurs/)).not.toBeInTheDocument();
    await user.keyboard("{Escape}");

    await openProject("Unimap+"); // équipe, pas d'avertissement
    expect(screen.getByText(/^Développeurs/)).toBeInTheDocument();
    expect(screen.queryByText(/site non responsive/i)).not.toBeInTheDocument();
  });
});
