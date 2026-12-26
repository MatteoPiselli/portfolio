import type { ExperienceCategory } from "@/types";

export const experienceCategories: ExperienceCategory[] = [
  {
    name: { fr: "Stages", en: "Internships" },
    experiences: [
      {
        title: { fr: "Développeur web stagiaire", en: "Web developer intern" },
        company: "Partenaires Particuliers",
        logo: "/experiences/partenaires-particuliers.png",
        preview: "/experiences/partenaires-particuliers-mini.jpg",
        period: { fr: "Février – mars 2023", en: "February – March 2023" },
        tasks: {
          fr: [
            "Refonte du site vitrine de l'entreprise",
            "Intégration responsive, du mobile à l'ordinateur",
          ],
          en: [
            "Redesign of the company website",
            "Responsive front-end build, from mobile to desktop",
          ],
        },
        stack: ["HTML", "CSS", "JavaScript"],
        url: "https://www.partenaires-particuliers.fr/",
      },
      {
        title: { fr: "Développeur web stagiaire", en: "Web developer intern" },
        company: "Transgourmet France",
        logo: "/experiences/transgourmet.png",
        preview: "/experiences/transgourmet-mini.png",
        period: { fr: "Juin – juillet 2022", en: "June – July 2022" },
        tasks: {
          fr: [
            "Premiers scripts JavaScript qui modifient le DOM",
            "Formation JavaScript sur OpenClassrooms",
          ],
          en: [
            "First JavaScript scripts that modify the DOM",
            "JavaScript course on OpenClassrooms",
          ],
        },
        stack: ["HTML", "CSS", "JavaScript"],
        url: "https://www.transgourmet.fr/",
      },
    ],
  },
];
