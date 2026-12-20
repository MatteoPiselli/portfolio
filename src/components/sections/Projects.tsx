"use client";

import { useCallback, useState } from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "@/data/projects";
import { getProjectLinks } from "@/lib/projects";
import ExternalLink from "@/components/ui/ExternalLink";
import Modal from "@/components/ui/Modal";
import SectionHeader from "@/components/ui/SectionHeader";
import ThemedImage from "@/components/ui/ThemedImage";
import type { Project } from "@/types";

const imageProps = { width: 700, height: 350 };
const pillClassName = "flex items-center gap-2 rounded-full bg-badge px-3 py-1.5 md:px-4 md:py-2";

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="relative flex w-full flex-col overflow-hidden rounded-2xl bg-card shadow-lg md:w-80">
      <ThemedImage
        src={project.image}
        alt={project.title}
        {...imageProps}
        sizes="(min-width: 768px) 320px, 100vw"
        className="h-48 w-full bg-inverse object-cover"
      />
      <div className="flex min-h-0 flex-1 flex-col p-4">
        <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
        <ul className="flex h-full flex-wrap items-start gap-2 pt-2 pb-8">
          {project.stack.map((tech) => (
            <li key={tech} className="rounded-full bg-badge px-2 py-1 text-xs font-semibold">
              {tech}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-4">
          {getProjectLinks(project).map(({ href, title, icon: Icon }) => (
            <ExternalLink
              key={href}
              href={href}
              title={title}
              aria-label={`${title} : ${project.title}`}
              className="transition hover:text-hover"
            >
              <Icon aria-hidden size={22} />
            </ExternalLink>
          ))}
          <button
            type="button"
            onClick={onOpen}
            className="ml-auto flex items-center gap-1 rounded-full bg-badge px-3 py-1 text-sm transition hover:bg-learn-hover"
          >
            <span>En savoir plus</span>
            <FaExternalLinkAlt aria-hidden size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <>
      <div className="relative overflow-hidden rounded-lg leading-[0]">
        <ThemedImage
          src={project.image}
          alt={project.title}
          {...imageProps}
          sizes="(min-width: 768px) 512px, 100vw"
          className="w-full bg-inverse object-cover"
        />
        {project.warning && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/75 p-2 md:p-4">
            <div className="px-2 text-center leading-normal md:px-4">
              <p className="mb-1 text-sm font-semibold text-white md:mb-2 md:text-base">
                {project.warning.title}
              </p>
              <p className="text-xs text-gray-300 md:text-base">{project.warning.message}</p>
            </div>
          </div>
        )}
      </div>

      {project.team && (
        <p className="mt-3 text-sm md:mt-4 md:text-base">
          <u>Développeurs</u> :
          {project.team.map(({ name, linkedin }) => (
            <ExternalLink
              key={name}
              href={linkedin}
              className="m-1 font-medium text-link hover:underline md:m-2"
            >
              {name}
            </ExternalLink>
          ))}
        </p>
      )}

      <div className="mt-3 mb-3 max-h-[35vh] overflow-y-auto pr-2 text-sm scrollbar-subtle md:mt-4 md:mb-4 md:max-h-[40vh] md:text-base">
        {project.details.map((paragraph) => (
          <p key={paragraph} className="mt-2 mb-2 md:mt-4 md:mb-4">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-sm md:gap-4 md:text-base">
        {getProjectLinks(project).map(({ href, label, title, icon: Icon }) => (
          <ExternalLink
            key={href}
            href={href}
            title={title}
            className={`${pillClassName} transition hover:text-hover`}
          >
            <Icon aria-hidden size={18} /> {label}
          </ExternalLink>
        ))}
        <span className={`${pillClassName} whitespace-nowrap md:ml-auto`}>
          {project.year}
        </span>
      </div>
    </>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <section id="projects" className="relative min-h-screen w-full bg-surface px-4 py-16 text-main">
      <div className="mb-12 flex flex-col items-center">
        <SectionHeader
          title="Projets"
          subtitle="Des projets réalisés pour mettre en pratique mes compétences."
        />
      </div>

      <div className="relative z-10 flex flex-col gap-10 md:flex-row md:justify-center">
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
    </section>
  );
}
