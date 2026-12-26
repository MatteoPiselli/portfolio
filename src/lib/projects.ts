import { FiGithub, FiGlobe, FiPlayCircle } from "react-icons/fi";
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

function keepDefined(items: (ProjectLinkItem | "" | undefined)[]): ProjectLinkItem[] {
  return items.filter((item): item is ProjectLinkItem => Boolean(item));
}

/** Liens mis en avant sur la carte : le site en ligne et la vidéo de démo. */
export function getMainLinks({ links }: Project): ProjectLinkItem[] {
  return keepDefined([
    links.site && { href: links.site, label: "Site", title: "Voir le site", icon: FiGlobe },
    links.demo && {
      href: links.demo,
      label: "Démo",
      title: "Voir la vidéo de démo",
      icon: FiPlayCircle,
    },
  ]);
}

/** Liens d'un projet, dans l'ordre d'affichage : front, back, code, site, démo. */
export function getProjectLinks(project: Project): ProjectLinkItem[] {
  const { links } = project;
  return keepDefined([
    links.repoFront && {
      href: links.repoFront,
      label: "Front",
      title: "Voir le code Frontend sur GitHub",
      icon: FiGithub,
    },
    links.repoBack && {
      href: links.repoBack,
      label: "Back",
      title: "Voir le code Backend sur GitHub",
      icon: FiGithub,
    },
    links.repo && {
      href: links.repo,
      label: "Code",
      title: "Voir le code sur GitHub",
      icon: FiGithub,
    },
    ...getMainLinks(project),
  ]);
}
