import { FiGithub, FiGlobe, FiPlayCircle } from "react-icons/fi";
import type { IconType } from "react-icons";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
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
export function getMainLinks({ links }: Project, locale: Locale): ProjectLinkItem[] {
  const { site, demo } = getDictionary(locale).projects.links;
  return keepDefined([
    links.site && { href: links.site, ...site, icon: FiGlobe },
    links.demo && { href: links.demo[locale] ?? links.demo.fr, ...demo, icon: FiPlayCircle },
  ]);
}

/** Liens d'un projet, dans l'ordre d'affichage : front, back, code, site, démo. */
export function getProjectLinks(project: Project, locale: Locale): ProjectLinkItem[] {
  const { links } = project;
  const { repoFront, repoBack, repo } = getDictionary(locale).projects.links;
  return keepDefined([
    links.repoFront && { href: links.repoFront, ...repoFront, icon: FiGithub },
    links.repoBack && { href: links.repoBack, ...repoBack, icon: FiGithub },
    links.repo && { href: links.repo, ...repo, icon: FiGithub },
    ...getMainLinks(project, locale),
  ]);
}
