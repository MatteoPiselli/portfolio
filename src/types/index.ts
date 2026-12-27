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
  demo?: Localized;
}

export interface TeamMember {
  name: string;
  linkedin: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Logo carré, affiché dans les vignettes sur mobile et tablette. */
  logo: string;
  /** Visuel au format 2:1, affiché en grand et dans les vignettes sur ordinateur. */
  image: Localized<ThemedImageSource>;
  /** Phrase d'introduction affichée sous le titre. */
  summary: Localized;
  /** Points clés, affichés en liste. */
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
