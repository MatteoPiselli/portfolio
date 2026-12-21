import type { ExperienceCategory } from "@/types";

export const experienceCategories: ExperienceCategory[] = [
  {
    name: "Stages",
    experiences: [
      {
        title: "Développeur web stagiaire",
        company: "Partenaires Particuliers",
        logo: "/experiences/partenaires-particuliers.png",
        preview: "/experiences/partenaires-particuliers-mini.jpg",
        period: "Février – mars 2023",
        tasks: [
          "Refonte du site vitrine de l'entreprise",
          "Intégration responsive, du mobile à l'ordinateur",
        ],
        stack: ["HTML", "CSS", "JavaScript"],
        url: "https://www.partenaires-particuliers.fr/",
      },
      {
        title: "Développeur web stagiaire",
        company: "Transgourmet France",
        logo: "/experiences/transgourmet.png",
        preview: "/experiences/transgourmet-mini.png",
        period: "Juin – juillet 2022",
        tasks: [
          "Premiers scripts JavaScript qui modifient le DOM",
          "Formation JavaScript sur OpenClassrooms",
        ],
        stack: ["HTML", "CSS", "JavaScript"],
        url: "https://www.transgourmet.fr/",
      },
    ],
  },
];
