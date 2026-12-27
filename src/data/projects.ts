import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "kollek",
    title: "Kollek",
    logo: "/projets/logos/kollek.webp",
    // Logo sans texte à traduire : même image dans les deux langues
    image: { fr: "/projets/kollek.png", en: "/projets/kollek.png" },
    links: {
      demo: {
        fr: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1797865655/kollek-demo_kpjzio.mp4",
        en: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1798318194/kollek-demo-en_desbf4.mp4",
      },
    },
    summary: {
      fr: "Application mobile pour gérer sa collection de mangas.",
      en: "Mobile app for managing your manga collection.",
    },
    highlights: {
      fr: [
        "Ajout des tomes par recherche de série ou par scan du code-barres ISBN, avec suivi de la lecture.",
        "API REST en Node.js/Express, avec une mise à jour chaque nuit par GitHub Actions.",
        "Création de l'interface en React Native avec Expo, TypeScript et NativeWind, avec connexion par Face ID.",
        "Partage de la collection avec ses amis par pseudo ou QR code, en lecture seule ou modifiable.",
      ],
      en: [
        "Add volumes by searching for a series or scanning the ISBN barcode, and track what you have read.",
        "REST API in Node.js/Express, with a nightly update run by GitHub Actions.",
        "Interface built in React Native with Expo, TypeScript and NativeWind, with Face ID sign-in.",
        "Share your collection with friends by username or QR code, as read-only or editable.",
      ],
    },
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
    logo: "/projets/logos/summoner-finder.webp",
    image: { fr: "/projets/summoner-finder.png", en: "/projets/summoner-finder-en.png" },
    links: {
      repoFront: "https://github.com/MatteoPiselli/leagueoflegends-api-frontend",
      repoBack: "https://github.com/MatteoPiselli/leagueoflegends-api-backend",
      site: "https://leagueoflegends-api-frontend.vercel.app/",
      demo: {
        fr: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1798308455/summonerfinder-demo_lkkrt9.mp4",
        en: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1798318272/summonerfinder-demo-en_scwb0g.mp4",
      },
    },
    summary: {
      fr: "Application web privée pour suivre le profil des joueurs de League of Legends.",
      en: "Private web app for following the profiles of League of Legends players.",
    },
    highlights: {
      fr: [
        "Recherche d'un joueur du serveur EUW par Riot ID\u00a0: classement, champions les plus joués et derniers matchs, avec le détail des dix joueurs.",
        "Accès sur invitation avec un compte Discord. Les demandes arrivent dans une page d'administration.",
        "API REST en Node.js/Express, appelée uniquement par le serveur Next.js. MongoDB garde les réponses de Riot et une file d'attente respecte les limites de la clé.",
        "Calendrier et résultats esport lus sur Leaguepedia.",
      ],
      en: [
        "Search for a player on the EUW server by Riot ID: rank, most played champions and recent matches, with details for all ten players.",
        "Invite-only access with a Discord account. Requests arrive on an admin page.",
        "REST API in Node.js/Express, called only by the Next.js server. MongoDB stores Riot's responses and a queue keeps requests within the key's limits.",
        "Esports schedule and results read from Leaguepedia.",
      ],
    },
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
    logo: "/projets/logos/unimap.webp",
    image: { fr: "/projets/unimap.png", en: "/projets/unimap-en.png" },
    links: {
      repoFront: "https://github.com/Myl-W/Unimap-frontend",
      repoBack: "https://github.com/Myl-W/Unimap-backend",
      demo: {
        fr: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1797872917/unimap-demo_c7fn3c.mp4",
        en: "https://res.cloudinary.com/da72rixci/video/upload/f_auto,q_auto/v1798318236/unimap-demo-en_aecy07.mp4",
      },
    },
    summary: {
      fr: "Application mobile collaborative sur l'accessibilité des lieux publics.",
      en: "Collaborative mobile app about the accessibility of public places.",
    },
    highlights: {
      fr: [
        "Interface en React Native avec Expo, carte Google Maps.",
        "API REST en Node.js/Express.js, authentification par JWT.",
        "Données stockées dans MongoDB, état de l'application géré avec Redux.",
        "Projet mené en Agile à quatre développeurs. Le code est versionné avec Git.",
      ],
      en: [
        "Interface in React Native with Expo, with a map from Google Maps.",
        "REST API in Node.js/Express.js, JWT authentication.",
        "Data stored in MongoDB, app state managed with Redux.",
        "Agile project built by four developers. The code is versioned with Git.",
      ],
    },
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
    logo: "/projets/logos/portfolio.webp",
    // Le thème opposé à celui de la page : la capture se détache du fond et montre l'autre thème
    image: {
      fr: { light: "/projets/portfolio-black.png", dark: "/projets/portfolio-white.png" },
      en: { light: "/projets/portfolio-black-en.png", dark: "/projets/portfolio-white-en.png" },
    },
    links: {
      repo: "https://github.com/MatteoPiselli/portfolio",
    },
    summary: {
      fr: "Le site que vous consultez, en Next.js avec l'App Router.",
      en: "The site you are viewing, built in Next.js with the App Router.",
    },
    highlights: {
      fr: [
        "Pages en TypeScript, styles en Tailwind CSS, mise en page responsive.",
        "Thème clair et thème sombre.",
        "Formulaire de contact envoyé par Formspree, champs validés côté client par des regex.",
      ],
      en: [
        "Pages in TypeScript, styles in Tailwind CSS, responsive layout.",
        "Light theme and dark theme.",
        "Contact form sent through Formspree, with fields validated client-side by regex.",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Formspree", "Jest"],
    year: "2025",
  },
];
