import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Project } from "@/types";

interface ProjectLinkItem {
  href: string;
  label: string;
}

/** Liens d'un projet : la démo, puis le site. */
export function getProjectLinks({ links }: Project, locale: Locale): ProjectLinkItem[] {
  const labels = getDictionary(locale).projects.links;
  const items = [
    { href: links.demo?.[locale], label: labels.demo },
    { href: links.site, label: labels.site },
  ];
  return items.filter((item): item is ProjectLinkItem => Boolean(item.href));
}
