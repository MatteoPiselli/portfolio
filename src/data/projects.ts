import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "kollek",
    title: "Kollek",
    image: "/projets/kollek.png",
    links: {
      demo: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1797865655/kollek-demo_kpjzio.mp4",
    },
    summary: "Application mobile pour gérer sa collection de mangas.",
    highlights: [
      "Ajout des tomes par recherche de série ou par scan du code-barres ISBN, avec suivi de la lecture.",
      "API REST en Node.js/Express, avec une mise à jour chaque nuit par GitHub Actions.",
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
      demo: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1798308455/summonerfinder-demo_lkkrt9.mp4",
    },
    summary:
      "Application web privée pour suivre le profil des joueurs de League of Legends.",
    highlights: [
      "Recherche d'un joueur du serveur EUW par Riot ID : classement, champions les plus joués et derniers matchs, avec le détail des dix joueurs.",
      "Accès sur invitation avec un compte Discord. Les demandes arrivent dans une page d'administration.",
      "API REST en Node.js/Express, appelée uniquement par le serveur Next.js. MongoDB garde les réponses de Riot et une file d'attente respecte les limites de la clé.",
      "Calendrier et résultats esport lus sur Leaguepedia.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Auth.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zod",
      "Jest",
      "Supertest",
      "GitHub Actions",
      "Vercel",
      "Riot Games API",
    ],
    year: "2026",
  },
  {
    slug: "unimap",
    title: "Unimap+",
    image: "/projets/unimap.png",
    links: {
      repoFront: "https://github.com/Myl-W/Unimap-frontend",
      repoBack: "https://github.com/Myl-W/Unimap-backend",
      demo: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1797872917/unimap-demo_c7fn3c.mp4",
    },
    summary:
      "Application mobile collaborative sur l'accessibilité des lieux publics.",
    highlights: [
      "Interface en React Native avec Expo, carte Google Maps.",
      "API REST en Node.js/Express.js, authentification par JWT.",
      "Données stockées dans MongoDB, état de l'application géré avec Redux.",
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
    slug: "portfolio",
    title: "Portfolio",
    image: {
      light: "/projets/portfolio-white.png",
      dark: "/projets/portfolio-black.png",
    },
    domain: "matteopiselli.dev",
    links: {
      repo: "https://github.com/MatteoPiselli/portfolio",
    },
    summary: "Le site que vous consultez, en Next.js avec l'App Router.",
    highlights: [
      "Pages en TypeScript, styles en Tailwind CSS, mise en page responsive.",
      "Thème clair et thème sombre.",
      "Formulaire de contact envoyé par Formspree, champs validés côté client par des regex.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Formspree", "Jest"],
    year: "2025",
  },
];
