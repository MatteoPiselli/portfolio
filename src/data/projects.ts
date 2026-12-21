import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "kollek",
    title: "Kollek",
    image: "/projets/kollek.png",
    links: {
      site: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1797865655/kollek-demo_kpjzio.mp4",
    },
    summary: "Application mobile pour gérer sa collection de mangas.",
    highlights: [
      "Ajout des tomes par recherche de série ou par scan du code-barres ISBN, avec suivi de la lecture.",
      "Développement d'une API REST en Node.js/Express, avec une mise à jour chaque nuit par GitHub Actions.",
      "Création de l'interface en React Native avec Expo, TypeScript et NativeWind, avec connexion par Face ID.",
      "Partage de la collection avec ses amis par pseudo ou QR code, en lecture seule ou modifiable.",
    ],
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Vitest",
      "Supertest",
      "GitHub Actions",
      "Vercel",
    ],
    year: "2026",
  },
  {
    slug: "summoner-finder",
    title: "SummonerFinder.gg",
    image: "/projets/summoner-finder.png",
    domain: "leagueoflegends-api-frontend.vercel.app",
    links: {
      repoFront: "https://github.com/MatteoPiselli/leagueoflegends-api-frontend",
      repoBack: "https://github.com/MatteoPiselli/leagueoflegends-api-backend",
      site: "https://leagueoflegends-api-frontend.vercel.app/",
    },
    summary:
      "Application web permettant de rechercher des profils de joueurs League of Legends.",
    highlights: [
      "Recherche par username et tagline avec affichage dynamique des statistiques de jeu.",
      "Développement d'une API REST en Node.js/Express pour interagir avec l'API de Riot Games et mise en cache MongoDB.",
      "Création de l'interface utilisateur en Next.js, Tailwind CSS, React Context et hooks personnalisés pour la gestion des données.",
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
      title: "Site non responsive",
      message:
        "Consultez-le sur ordinateur pour une meilleure expérience.",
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
    summary:
      "Application mobile collaborative dédiée à l'accessibilité des lieux publics.",
    highlights: [
      "Interface développée en React Native/Expo, intégration de Google Maps.",
      "Authentification sécurisée avec JWT, API REST en Node.js/Express.js.",
      "Stockage des données dans Redux et MongoDB.",
      "Projet mené en Agile à quatre développeurs. Le code est versionné avec Git.",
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
    domain: "matteopiselli.dev",
    links: {
      repo: "https://github.com/MatteoPiselli/portfolio",
      site: "https://matteopiselli.dev",
    },
    summary:
      "Application web responsive mettant en avant mes compétences, projets et expériences professionnelles.",
    highlights: [
      "Interface responsive en Next.js, TypeScript et Tailwind CSS.",
      "Thème clair et thème sombre, sans flash au chargement.",
      "Formulaire de contact avec Formspree, validation côté client avec des regex.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Formspree", "Jest"],
    year: "2025",
  },
];
