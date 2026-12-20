import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "summoner-finder",
    title: "SummonerFinder.gg",
    image: "/projets/summoner-finder.png",
    links: {
      repoFront: "https://github.com/MatteoPiselli/leagueoflegends-api-frontend",
      repoBack: "https://github.com/MatteoPiselli/leagueoflegends-api-backend",
      site: "https://leagueoflegends-api-frontend.vercel.app/",
    },
    details: [
      "Application web permettant de rechercher des profils de joueurs League of Legends.",
      "- Recherche par username et tagline avec affichage dynamique des statistiques de jeu.",
      "- Développement d’une API REST en Node.js/Express pour interagir avec l’API de Riot Games et mise en cache MongoDB.",
      "- Création de l'interface utilisateur en Next.js, Tailwind CSS, React Context et hooks personnalisés pour la gestion des données.",
    ],
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Jest",
      "Riot Games API",
    ],
    warning: {
      title: "⚠️ Site non responsive ⚠️",
      message:
        "Pour une expérience optimale, veuillez consulter ce site sur ordinateur.",
    },
    year: "2025",
  },
  {
    slug: "unimap",
    title: "Unimap+",
    image: "/projets/unimap.png",
    links: {
      repoFront: "https://github.com/Myl-W/Unimap-frontend",
      repoBack: "https://github.com/Myl-W/Unimap-backend",
      site: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1764863596/unimap_sggjak.mp4",
    },
    details: [
      "Application mobile collaborative dédiée à l’accessibilité des lieux publics.",
      "- Interface développée en React Native/Expo, intégration de Google Maps.",
      "- Authentification sécurisée avec JWT, API REST en Node.js/Express.js.",
      "- Stockage des données dans Redux et MongoDB.",
      "- Projet mené en méthodologie Agile, travail en équipe avec répartition claire des rôles, une communication continue, et l’utilisation de Git pour la gestion de version.",
    ],
    team: [
      { name: "Matteo", linkedin: "https://www.linkedin.com/in/matteo-piselli/" },
      {
        name: "Mylène",
        linkedin: "https://www.linkedin.com/in/mylène-wan-56665512a/",
      },
      {
        name: "Salim",
        linkedin: "https://www.linkedin.com/in/salim-bouras-63a2492b7/",
      },
      {
        name: "Karel",
        linkedin: "https://www.linkedin.com/in/karel-buet-185a57331/",
      },
    ],
    stack: [
      "React Native",
      "Expo",
      "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Maps API",
    ],
    year: "2025",
  },
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    image: {
      light: "/projets/portfolio-v2-white.png",
      dark: "/projets/portfolio-v2-black.png",
    },
    links: {
      repo: "https://github.com/MatteoPiselli/portfolio",
      site: "https://matteopiselli.dev",
    },
    details: [
      "Application web responsive mettant en avant mes compétences, projets et expériences professionnelles.",
      "- Interface moderne, responsive et animée en Next.js et Tailwind CSS.",
      "- Implémentation d'un dark/light mode",
      "- Formulaire de contact avec Formspree, validation côté client avec des regex.",
    ],
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Formspree",
      "particles.js",
    ],
    year: "2025",
  },
];
