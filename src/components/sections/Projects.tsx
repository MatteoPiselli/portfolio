"use client";

import { useCallback, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/projects";
import { getMainLink, getProjectLinks } from "@/lib/projects";
import DashList from "@/components/ui/DashList";
import ExternalLink from "@/components/ui/ExternalLink";
import Modal from "@/components/ui/Modal";
import Section from "@/components/ui/Section";
import TagList from "@/components/ui/TagList";
import ThemedImage from "@/components/ui/ThemedImage";
import type { Project } from "@/types";

/** Capture du projet, au même cadrage 2:1 dans la carte et dans la modale. */
function ProjectPreview({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <ThemedImage
      src={project.image}
      alt={`Aperçu de ${project.title}`}
      width={700}
      height={350}
      sizes={sizes}
      className="aspect-2/1 w-full bg-raised object-cover object-top"
    />
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const mainLink = getMainLink(project);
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
          {project.domain ?? "Application mobile"}
        </span>
      </div>
      <ProjectPreview
        project={project}
        sizes="(min-width: 1024px) 476px, (min-width: 768px) 50vw, 100vw"
      />

      <div className="flex flex-1 flex-col border-t border-line p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-medium">{project.title}</h3>
          <span className="font-mono text-xs text-secondary tabular-nums">{project.year}</span>
        </div>
        <div className="mt-3">
          <TagList items={project.stack} label="Stack technique" />
        </div>
        {/* Les liens vers le code, parfois en double (front et back), restent dans la modale */}
        <div className="mt-auto flex items-center justify-between pt-6">
          <button
            type="button"
            onClick={onOpen}
            className="-ml-3 h-9 rounded-lg px-3 text-sm transition-colors hover:bg-raised"
          >
            En savoir plus
          </button>
          {mainLink && (
            <ExternalLink
              href={mainLink.href}
              aria-label={`${mainLink.title} : ${project.title}`}
              className="-mr-2 flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-secondary transition-colors hover:bg-raised hover:text-main"
            >
              {mainLink.label}
              <FiArrowUpRight aria-hidden size={16} />
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <div className="relative overflow-hidden rounded-lg border border-line leading-0">
        <ProjectPreview project={project} sizes="(min-width: 768px) 512px, 100vw" />
        {project.warning && (
          <div className="absolute inset-0 flex items-center justify-center bg-scrim/75 p-4">
            <div className="text-center leading-normal">
              <p className="text-sm font-medium text-white md:text-base">{project.warning.title}</p>
              <p className="mt-1 text-xs text-white/75 md:text-sm">{project.warning.message}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 max-h-[35vh] overflow-y-auto pr-2 text-[15px]/relaxed scrollbar-subtle md:max-h-[40vh]">
        <p>{project.summary}</p>
        {project.highlights.length > 0 && <DashList items={project.highlights} className="mt-4" />}
        {project.team && (
          <p className="mt-4 text-sm text-secondary">
            Développeurs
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
        <TagList items={project.stack} label="Stack technique" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-6">
        {getProjectLinks(project).map(({ href, label, title, icon: Icon }) => (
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

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <Section
      id="projects"
      title="Projets"
      subtitle="Deux applications web et deux applications mobiles"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onOpen={() => setSelected(project)}
          />
        ))}
      </div>

      {selected && (
        <Modal title={selected.title} onClose={closeModal}>
          <ProjectDetails project={selected} />
        </Modal>
      )}
    </Section>
  );
}
