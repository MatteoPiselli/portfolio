"use client";

import { useCallback, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/projects";
import { getMainLinks, getProjectLinks } from "@/lib/projects";
import DashList from "@/components/ui/DashList";
import ExternalLink from "@/components/ui/ExternalLink";
import Modal from "@/components/ui/Modal";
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

/** Capture du projet, au même cadrage 2:1 dans la carte et dans la modale. */
function ProjectPreview({ project, locale, sizes }: ProjectProps & { sizes: string }) {
  return (
    <ThemedImage
      src={project.image[locale]}
      alt={getDictionary(locale).projects.previewAlt(project.title)}
      width={700}
      height={350}
      sizes={sizes}
      className="aspect-2/1 w-full bg-raised object-cover object-top"
    />
  );
}

function ProjectCard({ project, locale, onOpen }: ProjectProps & { onOpen: () => void }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.projects;

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card">
      {/* La capture est présentée comme une fenêtre de navigateur */}
      <div className="flex h-9 items-center gap-3 border-b border-line px-4">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-2 rounded-full bg-raised" />
          ))}
        </span>
        <span className="truncate font-mono text-xs text-secondary">
          {project.domain ?? t.mobileApp}
        </span>
      </div>
      <ProjectPreview
        project={project}
        locale={locale}
        sizes="(min-width: 1024px) 476px, (min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col border-t border-line p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-medium">{project.title}</h3>
          <span className="font-mono text-xs text-secondary tabular-nums">{project.year}</span>
        </div>
        <div className="mt-3">
          <TagList items={project.stack} label={dictionary.techStack} />
        </div>
        {/* Les liens vers le code, parfois en double (front et back), restent dans la modale */}
        <div className="mt-auto flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={onOpen}
            className="-ml-3 h-9 rounded-lg px-3 text-sm transition-colors hover:bg-raised"
          >
            {t.more}
          </button>
          <div className="-mr-2 flex">
            {getMainLinks(project, locale).map(({ href, label, title }) => (
              <ExternalLink
                key={href}
                href={href}
                aria-label={t.linkLabel(title, project.title)}
                className="flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-secondary transition-colors hover:bg-raised hover:text-main"
              >
                {label}
                <FiArrowUpRight aria-hidden size={16} />
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectDetails({ project, locale }: ProjectProps) {
  const dictionary = getDictionary(locale);
  const highlights = project.highlights[locale];

  return (
    <>
      <div className="overflow-hidden rounded-lg border border-line leading-0">
        <ProjectPreview project={project} locale={locale} sizes="(min-width: 768px) 512px, 100vw" />
      </div>

      <div className="mt-6 max-h-[35vh] overflow-y-auto pr-2 text-[15px]/relaxed scrollbar-subtle md:max-h-[40vh]">
        <p>{project.summary[locale]}</p>
        {highlights.length > 0 && <DashList items={highlights} className="mt-4" />}
        {project.team && (
          <p className="mt-4 text-sm text-secondary">
            {dictionary.projects.developers}
            {" · "}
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

      <div className="mt-6">
        <TagList items={project.stack} label={dictionary.techStack} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-6">
        {getProjectLinks(project, locale).map(({ href, label, title, icon: Icon }) => (
          <ExternalLink
            key={href}
            href={href}
            title={title}
            className="flex h-9 items-center gap-2 rounded-lg border border-line px-3 text-sm transition-colors hover:bg-raised"
          >
            <Icon aria-hidden size={16} strokeWidth={1.75} className="text-secondary" /> {label}
          </ExternalLink>
        ))}
        <span className="ml-auto font-mono text-xs text-secondary tabular-nums">{project.year}</span>
      </div>
    </>
  );
}

export default function Projects({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.projects;
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <Section
      id="projects"
      title={t.title}
      subtitle={t.subtitle}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            onOpen={() => setSelected(project)}
          />
        ))}
      </div>

      {selected && (
        <Modal title={selected.title} closeLabel={dictionary.close} onClose={closeModal}>
          <ProjectDetails project={selected} locale={locale} />
        </Modal>
      )}
    </Section>
  );
}
