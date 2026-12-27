"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/projects";
import { getProjectLinks } from "@/lib/projects";
import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import TagList from "@/components/ui/TagList";
import ThemedImage from "@/components/ui/ThemedImage";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Project } from "@/types";

interface ProjectProps {
  project: Project;
  locale: Locale;
}

/** Onglet visé par une touche : les flèches bouclent, Début et Fin vont aux extrémités. */
function getTargetIndex(key: string, current: number): number | null {
  const last = projects.length - 1;
  switch (key) {
    case "ArrowRight":
    case "ArrowDown":
      return current === last ? 0 : current + 1;
    case "ArrowLeft":
    case "ArrowUp":
      return current === 0 ? last : current - 1;
    case "Home":
      return 0;
    case "End":
      return last;
    default:
      return null;
  }
}

/** Visuel 2:1 du projet, en grand ou en vignette. */
function ProjectPreview({ project, locale, alt, sizes }: ProjectProps & { alt: string; sizes: string }) {
  return (
    <ThemedImage
      src={project.image[locale]}
      alt={alt}
      width={1400}
      height={700}
      sizes={sizes}
      className="size-full object-cover object-top"
    />
  );
}

/** Vignette : le logo, puis le visuel du projet à partir de `lg`, quand il a la place d'être lisible. */
function ProjectThumbnail({ project, locale }: ProjectProps) {
  return (
    <>
      <Image src={project.logo} alt="" width={44} height={44} className="rounded-[10px] lg:hidden" />
      <span className="absolute inset-0 hidden lg:block">
        <ProjectPreview project={project} locale={locale} alt="" sizes="176px" />
      </span>
    </>
  );
}

function ProjectDetails({ project, locale }: ProjectProps) {
  const dictionary = getDictionary(locale);
  const t = dictionary.projects;

  return (
    <div className="grid content-start gap-6 md:grid-cols-2 md:gap-12">
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-2xl font-medium tracking-[-0.02em]">{project.title}</h3>
          <span className="text-sm text-secondary tabular-nums">{project.year}</span>
        </div>
        <p className="mt-2">{project.summary[locale]}</p>
        <div className="mt-4">
          <TagList items={project.stack} label={dictionary.techStack} />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 empty:hidden">
          {getProjectLinks(project, locale).map(({ href, label }, index) => {
            const isMain = index === 0;
            return (
              <ExternalLink
                key={href}
                href={href}
                aria-label={t.linkLabel(label, project.title)}
                className={
                  isMain
                    ? "btn-primary"
                    : "flex h-11 items-center gap-1 text-sm font-medium text-secondary transition-colors hover:text-main"
                }
              >
                {label}
                {!isMain && <FiArrowUpRight aria-hidden size={16} />}
              </ExternalLink>
            );
          })}
        </div>
      </div>

      <div className="text-sm/relaxed text-secondary">
        <ul className="space-y-2.5">
          {project.highlights[locale].map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        {project.team && (
          <p className="mt-4">
            {t.developers}{" "}
            {project.team.map(({ name, linkedin }, index) => (
              <span key={name}>
                {index > 0 && ", "}
                <ExternalLink href={linkedin} className="text-accent hover:underline">
                  {name}
                </ExternalLink>
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Projects({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).projects;
  const id = useId();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const tabId = (project: Project) => `${id}-tab-${project.slug}`;
  const panelId = (project: Project) => `${id}-panel-${project.slug}`;

  const handleKeyDown = (event: KeyboardEvent) => {
    const target = getTargetIndex(event.key, selectedIndex);
    if (target === null) return;
    event.preventDefault();
    setSelectedIndex(target);
    tabRefs.current[target]?.focus();
  };

  return (
    <Section id="projects" title={t.title} subtitle={t.subtitle}>
      {/* Les panneaux reprennent les pistes de cette grille (subgrid) : les vignettes se glissent entre
          le visuel et les détails sur mobile, et à droite du visuel à partir de `md` */}
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[minmax(0,1fr)_88px] lg:grid-cols-[minmax(0,1fr)_176px]">
        <div
          role="tablist"
          aria-label={t.title}
          onKeyDown={handleKeyDown}
          className="z-10 col-start-1 row-start-2 grid auto-cols-fr grid-flow-col gap-2.5 md:col-start-2 md:row-start-1 md:auto-cols-auto md:auto-rows-fr md:grid-flow-row md:gap-3"
        >
          {projects.map((project, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={project.slug}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={tabId(project)}
                aria-label={project.title}
                aria-selected={isSelected}
                aria-controls={panelId(project)}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
                className={`relative flex h-16 items-center justify-center overflow-hidden rounded-lg border bg-card transition-colors md:h-auto ${
                  isSelected ? "border-accent ring-1 ring-accent" : "border-line hover:border-field"
                }`}
              >
                <ProjectThumbnail project={project} locale={locale} />
              </button>
            );
          })}
        </div>

        {projects.map((project, index) => {
          const isSelected = index === selectedIndex;
          return (
            // À partir de `md`, les panneaux inactifs gardent leur place : la hauteur ne change pas d'un projet à l'autre
            <div
              key={project.slug}
              role="tabpanel"
              id={panelId(project)}
              aria-labelledby={tabId(project)}
              aria-hidden={!isSelected}
              className={`col-start-1 row-span-3 row-start-1 grid grid-cols-subgrid grid-rows-subgrid md:col-span-2 md:col-start-1 md:row-span-2 md:row-start-1 ${
                isSelected ? "" : "invisible max-md:hidden"
              }`}
            >
              <div className="aspect-2/1 overflow-hidden rounded-xl border border-line bg-raised md:rounded-2xl">
                <ProjectPreview
                  project={project}
                  locale={locale}
                  alt={t.previewAlt(project.title)}
                  sizes="(min-width: 1024px) 788px, (min-width: 768px) calc(100vw - 148px), calc(100vw - 48px)"
                />
              </div>
              <div className="row-start-3 pt-3 md:col-span-2 md:row-start-2 md:pt-5">
                <ProjectDetails project={project} locale={locale} />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
