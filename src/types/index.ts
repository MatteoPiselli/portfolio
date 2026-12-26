import type { IconType } from "react-icons";
import type { Localized } from "@/i18n/config";

export type Theme = "light" | "dark";

/** Image unique, ou une image par thème. */
export type ThemedImageSource = string | Record<Theme, string>;

export interface NavLink {
  href: `#${string}`;
  label: Localized;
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
  name: Localized;
  /** Courte phrase de contexte affichée sous le titre. */
  description: Localized;
  skills: Skill[];
}

export interface ProjectLinks {
  repo?: string;
  repoFront?: string;
  repoBack?: string;
  site?: string;
  /** Vidéo de démo, affichée en plus du site quand le projet a les deux. */
  demo?: { fr: string; /** Sans vidéo anglaise, la page anglaise mène à la française. */ en?: string };
}

export interface TeamMember {
  name: string;
  linkedin: string;
}

export interface Project {
  slug: string;
  title: string;
  image: Localized<ThemedImageSource>;
  /** Adresse affichée dans la barre de la fenêtre de l'aperçu. Sans adresse, on affiche « Application mobile ». */
  domain?: string;
  /** Phrase d'introduction affichée en tête de la modale. */
  summary: Localized;
  /** Points clés, affichés en liste sous l'introduction. */
  highlights: Localized<string[]>;
  stack: string[];
  links: ProjectLinks;
  team?: TeamMember[];
  year: string;
}

export interface Experience {
  title: Localized;
  company: string;
  logo: string;
  preview: string;
  period: Localized;
  tasks: Localized<string[]>;
  stack: string[];
  url: string;
}

export interface ExperienceCategory {
  name: Localized;
  experiences: Experience[];
}
