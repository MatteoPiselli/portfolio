import type { ExperienceCategory } from "@/types";

export const experienceCategories: ExperienceCategory[] = [
  {
    name: "Développeur 💻",
    experiences: [
      {
        title: "Développeur Web Stagiaire",
        company: "Partenaires Particuliers",
        logo: "/experiences/partenaires-particuliers.png",
        preview: "/experiences/partenaires-particuliers-mini.jpg",
        period: "Février - Mars 2023",
        tasks: [
          "Refonte complète du site vitrine de l’entreprise.",
          "Intégration responsive pour tous formats d’écran.",
        ],
        stack: "HTML, CSS, Javascript",
        url: "https://www.partenaires-particuliers.fr/",
      },
      {
        title: "Développeur Web Stagiaire",
        company: "Transgourmet France",
        logo: "/experiences/transgourmet.png",
        preview: "/experiences/transgourmet-mini.png",
        period: "Juin - Juillet 2022",
        tasks: [
          "Découverte de JavaScript, manipulation du DOM.",
          "Formation via OpenClassrooms + premiers scripts dynamiques.",
        ],
        stack: "HTML, CSS, Javascript",
        url: "https://www.transgourmet.fr/",
      },
    ],
  },
];
