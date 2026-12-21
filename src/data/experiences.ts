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
          "Refonte complète du site vitrine de l’entreprise",
          "Intégration responsive pour tous les formats d’écran",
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
          "Découverte de JavaScript et manipulation du DOM",
          "Formation OpenClassrooms et premiers scripts dynamiques",
        ],
        stack: ["HTML", "CSS", "JavaScript"],
        url: "https://www.transgourmet.fr/",
      },
    ],
  },
];
