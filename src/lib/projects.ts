import { FaGithub, FaGlobe } from "react-icons/fa";
import type { IconType } from "react-icons";
import type { Project } from "@/types";

interface ProjectLinkItem {
  href: string;
  /** Libellé court affiché dans la modale. */
  label: string;
  /** Description complète (infobulle et lecteurs d'écran). */
  title: string;
  icon: IconType;
}

/** Liens d'un projet, dans l'ordre d'affichage : front, back, code, site. */
export function getProjectLinks({ links }: Project): ProjectLinkItem[] {
  const items: (ProjectLinkItem | "" | undefined)[] = [
    links.repoFront && {
      href: links.repoFront,
      label: "Front",
      title: "Voir le code Frontend sur GitHub",
      icon: FaGithub,
    },
    links.repoBack && {
      href: links.repoBack,
      label: "Back",
      title: "Voir le code Backend sur GitHub",
      icon: FaGithub,
    },
    links.repo && {
      href: links.repo,
      label: "Code",
      title: "Voir le code sur GitHub",
      icon: FaGithub,
    },
    links.site && {
      href: links.site,
      label: "Site",
      title: "Voir le site",
      icon: FaGlobe,
    },
  ];
  return items.filter((item): item is ProjectLinkItem => Boolean(item));
}
