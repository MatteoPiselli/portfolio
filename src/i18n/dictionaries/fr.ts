import { MESSAGE_MAX_LENGTH } from "@/lib/validation";

export const fr = {
  nav: {
    label: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  theme: {
    label: "Activer le mode sombre",
    toLight: "Passer en thème clair",
    toDark: "Passer en thème sombre",
  },
  scrollToTop: "Remonter en haut de la page",
  techStack: "Stack technique",
  hero: {
    eyebrow: "Développeur full stack · web et mobile",
    title: "Des applications web et mobiles, de la base de données à l'interface",
    intro:
      "Je développe avec MongoDB, Express, React et Node.js. Pour le mobile, j'utilise React Native et Expo.",
    contact: "Me contacter",
    projects: "Voir les projets",
    portraitAlt: "Portrait de Matteo Piselli devant ses écrans de code",
    mainStack: "Stack principale",
  },
  skills: {
    title: "Stack technique",
    subtitle: "Les outils que j'utilise sur mes projets",
  },
  projects: {
    title: "Projets",
    subtitle: "Deux applications web et deux applications mobiles",
    developers: "Développeurs\u00a0:",
    previewAlt: (project: string) => `Aperçu de ${project}`,
    /** Nom d'un lien pour les lecteurs d'écran, avec le projet concerné. */
    linkLabel: (link: string, project: string) => `${link} : ${project}`,
    links: {
      demo: "Voir la démo",
      site: "Voir le site",
      repoFront: "Code front",
      repoBack: "Code back",
      repo: "Voir le code",
    },
  },
  experiences: {
    title: "Expériences",
    subtitle: "Deux stages en développement web",
    logoAlt: (company: string) => `Logo ${company}`,
    visitSite: (company: string) => `Voir le site de ${company}`,
  },
  contact: {
    title: "On travaille ensemble\u00a0?",
    subtitle: "Écrivez-moi via ce formulaire, je vous réponds par email",
    fields: {
      name: {
        label: "Nom",
        placeholder: "Votre nom",
        error: "Le nom doit contenir uniquement des lettres, des espaces et des tirets.",
      },
      email: {
        label: "Email",
        placeholder: "votre@email.com",
        error: "Email invalide.",
      },
      message: {
        label: "Message",
        placeholder: "Votre message",
        error: `Message requis (max ${MESSAGE_MAX_LENGTH} caractères)`,
      },
    },
    submit: "Envoyer",
    submitting: "Envoi en cours…",
    successTitle: "Merci pour votre message",
    successText: "Je vous réponds dès que possible.",
  },
};

/** Le français sert de modèle : les autres langues doivent avoir les mêmes clés. */
export type Dictionary = typeof fr;
