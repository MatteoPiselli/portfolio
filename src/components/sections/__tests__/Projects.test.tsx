import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Projects from "@/components/sections/Projects";
import { projects } from "@/data/projects";

const getTab = (name: string) => screen.getByRole("tab", { name });
/** Le seul panneau visible : les autres sont masqués, y compris aux lecteurs d'écran. */
const getPanel = () => screen.getByRole("tabpanel");
const getLinks = () =>
  within(getPanel()).getAllByRole("link").map((link) => link.textContent);

describe("Projects", () => {
  it("affiche une vignette par projet et ouvre le premier", () => {
    render(<Projects locale="fr" />);

    expect(screen.getAllByRole("tab")).toHaveLength(projects.length);
    expect(getTab(projects[0].title)).toHaveAttribute("aria-selected", "true");
    expect(getPanel()).toHaveAccessibleName(projects[0].title);
  });

  it("garde les textes de tous les projets dans la page", () => {
    const { container } = render(<Projects locale="fr" />);
    for (const { summary, highlights } of projects) {
      for (const text of [summary.fr, ...highlights.fr]) {
        expect(container.textContent).toContain(text);
      }
    }
  });

  it("change de projet au clic", async () => {
    const user = userEvent.setup();
    render(<Projects locale="fr" />);

    await user.click(getTab("Unimap+"));

    expect(getTab("Unimap+")).toHaveAttribute("aria-selected", "true");
    expect(getTab("Kollek")).toHaveAttribute("aria-selected", "false");
    expect(getPanel()).toHaveAccessibleName("Unimap+");
  });

  it("se parcourt au clavier, en boucle, avec un seul arrêt de tabulation", async () => {
    const user = userEvent.setup();
    render(<Projects locale="fr" />);
    const first = projects[0].title;
    const last = projects[projects.length - 1].title;

    await user.tab();
    expect(getTab(first)).toHaveFocus();

    for (const [key, title] of [
      ["{ArrowDown}", projects[1].title],
      ["{ArrowUp}", first],
      ["{ArrowLeft}", last],
      ["{ArrowRight}", first],
      ["{End}", last],
      ["{Home}", first],
    ]) {
      await user.keyboard(key);
      expect(getTab(title)).toHaveFocus();
      expect(getPanel()).toHaveAccessibleName(title);
    }

    await user.tab();
    expect(within(getPanel()).getAllByRole("link")[0]).toHaveFocus();
  });

  it("affiche les liens de chaque projet, la démo en premier", async () => {
    const user = userEvent.setup();
    render(<Projects locale="fr" />);

    expect(getLinks()).toEqual(["Voir la démo"]);
    await user.click(getTab("SummonerFinder.gg"));
    expect(getLinks()).toEqual(["Voir la démo", "Voir le site", "Code front", "Code back"]);
    await user.click(getTab("Portfolio"));
    expect(getLinks()).toEqual(["Voir le code"]);
  });

  it("affiche l'équipe seulement pour les projets concernés", async () => {
    const user = userEvent.setup();
    render(<Projects locale="fr" />);

    await user.click(getTab("SummonerFinder.gg")); // projet personnel
    expect(within(getPanel()).queryByText(/^Développeurs/)).not.toBeInTheDocument();
    await user.click(getTab("Unimap+")); // projet d'équipe
    expect(within(getPanel()).getByText(/^Développeurs/)).toBeInTheDocument();
  });

  it("s'affiche en anglais", async () => {
    const user = userEvent.setup();
    render(<Projects locale="en" />);
    await user.click(getTab("Unimap+"));

    const panel = within(getPanel());
    const unimap = projects.find(({ slug }) => slug === "unimap")!;
    expect(panel.getByText(unimap.summary.en)).toBeInTheDocument();
    expect(panel.getByText(/^Developers/)).toBeInTheDocument();
    expect(panel.getByRole("link", { name: "Watch the demo: Unimap+" })).toHaveAttribute(
      "href",
      unimap.links.demo!.en,
    );
  });
});
