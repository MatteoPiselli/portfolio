import type { IconType } from "react-icons";

export type Theme = "light" | "dark";

/** Image unique, ou une image par thème. */
export type ThemedImageSource = string | Record<Theme, string>;

export interface NavLink {
  href: `#${string}`;
  label: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

export interface Skill {
  name: string;
  icon: IconType;
  /** Logo sombre (ex. Expo) : affiché sur une pastille pour rester lisible. */
  onBadge?: boolean;
}

export interface SkillCategory {
  name: string;
  /** Courte phrase de contexte affichée sous le titre. */
  description: string;
  skills: Skill[];
}

export interface ProjectLinks {
  repo?: string;
  repoFront?: string;
  repoBack?: string;
  site?: string;
  /** Vidéo de démo, quand le projet n'est pas en ligne. */
  demo?: string;
}

export interface TeamMember {
  name: string;
  linkedin: string;
}

export interface Project {
  slug: string;
  title: string;
  image: ThemedImageSource;
  /** Adresse affichée dans la barre de la fenêtre de l'aperçu. Sans adresse, on affiche « Application mobile ». */
  domain?: string;
  /** Phrase d'introduction affichée en tête de la modale. */
  summary: string;
  /** Points clés, affichés en liste sous l'introduction. */
  highlights: string[];
  stack: string[];
  links: ProjectLinks;
  team?: TeamMember[];
  /** Avertissement affiché sur l'image dans la modale. */
  warning?: { title: string; message: string };
  year: string;
}

export interface Experience {
  title: string;
  company: string;
  logo: string;
  preview: string;
  period: string;
  tasks: string[];
  stack: string[];
  url: string;
}

export interface ExperienceCategory {
  name: string;
  experiences: Experience[];
}
