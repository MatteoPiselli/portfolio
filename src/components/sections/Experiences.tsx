import Image from "next/image";
import { experienceCategories } from "@/data/experiences";
import ExternalLink from "@/components/ui/ExternalLink";
import type { Experience } from "@/types";

function ExperienceCard({ experience }: { experience: Experience }) {
  const { title, company, logo, preview, period, tasks, stack, url } = experience;

  return (
    <article className="rounded-2xl bg-card p-6 shadow-lg transition-shadow hover:shadow-xl md:w-1/2">
      {/* En-tête */}
      <div className="mb-6 flex items-center space-x-4">
        <div className="relative h-14 w-14 shrink-0">
          <Image
            src={logo}
            alt={`Logo ${company}`}
            fill
            sizes="56px"
            className="rounded-lg object-contain"
          />
        </div>
        <div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-lg">{company}</p>
          <p className="text-sm text-secondary">{period}</p>
        </div>
      </div>

      {/* Missions réalisées */}
      <div className="mb-6">
        <h4 className="mb-3 text-lg font-semibold">📌 Missions réalisées :</h4>
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task} className="flex items-start">
              <span className="mr-2" aria-hidden>
                ✅
              </span>
              <span>{task}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mb-6 text-sm font-semibold">
        <span className="underline">Stack technique</span> : {stack}
      </p>

      {/* Lien et aperçu */}
      <div className="flex items-center space-x-4">
        <div className="relative h-14 w-24 overflow-hidden rounded-lg">
          <Image
            src={preview}
            alt={`Aperçu du site ${company}`}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
        <ExternalLink
          href={url}
          className="flex items-center text-link italic transition duration-200 hover:scale-105 hover:opacity-70"
        >
          Voir le site web ←
        </ExternalLink>
      </div>
    </article>
  );
}

export default function Experiences() {
  return (
    <section id="experiences" className="relative min-h-screen w-full bg-surface text-main">
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-24">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          Expériences Professionnelles
        </h2>

        <div className="mx-auto mt-24 max-w-4xl">
          {experienceCategories.map(({ name, experiences }) => (
            <div key={name}>
              <h3 className="mb-8 border-b-2 border-line pb-2 text-2xl font-semibold">
                {name}
              </h3>
              <div className="space-y-8 md:flex md:gap-4 md:space-y-0">
                {experiences.map((experience) => (
                  <ExperienceCard key={experience.company} experience={experience} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
