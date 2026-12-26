import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "@/components/sections/Projects";
import { projects } from "@/data/projects";

const getCard = (title: string) =>
  within(screen.getByRole("heading", { name: title, level: 3 }).closest("article")!);

describe("Projects", () => {
  it("affiche une carte par projet", () => {
    render(<Projects locale="fr" />);
    for (const project of projects) {
      expect(screen.getByRole("heading", { name: project.title, level: 3 })).toBeInTheDocument();
    }
  });

  it("affiche le site et la démo de SummonerFinder, et aucun lien vers le site sur le Portfolio", () => {
    render(<Projects locale="fr" />);
    const cardLinks = (title: string) =>
      getCard(title).queryAllByRole("link").map((link) => link.textContent);

    expect(cardLinks("SummonerFinder.gg")).toEqual(["Site", "Démo"]);
    expect(cardLinks("Portfolio")).toEqual([]);
  });

  it("ouvre la modale du projet et la ferme avec le bouton", async () => {
    const user = userEvent.setup();
    render(<Projects locale="fr" />);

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
    render(<Projects locale="fr" />);

    await user.click(screen.getAllByRole("button", { name: /en savoir plus/i })[1]);
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("affiche l'équipe seulement pour les projets concernés", async () => {
    const user = userEvent.setup();
    render(<Projects locale="fr" />);
    const openProject = (title: string) =>
      user.click(getCard(title).getByRole("button", { name: /en savoir plus/i }));

    await openProject("SummonerFinder.gg"); // projet personnel
    expect(screen.queryByText(/^Développeurs/)).not.toBeInTheDocument();
    await user.keyboard("{Escape}");

    await openProject("Unimap+"); // projet d'équipe
    expect(screen.getByText(/^Développeurs/)).toBeInTheDocument();
  });

  it("affiche la carte et la modale en anglais", async () => {
    const user = userEvent.setup();
    render(<Projects locale="en" />);

    const card = getCard("Unimap+");
    expect(card.getByText("Mobile app")).toBeInTheDocument();
    expect(card.getByRole("link", { name: "Watch the demo video: Unimap+" })).toBeInTheDocument();
    await user.click(card.getByRole("button", { name: "Learn more" }));

    const dialog = within(screen.getByRole("dialog"));
    const unimap = projects.find(({ slug }) => slug === "unimap")!;
    expect(dialog.getByText(unimap.summary.en)).toBeInTheDocument();
    expect(dialog.getByText(/^Developers/)).toBeInTheDocument();
    expect(dialog.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });
});
