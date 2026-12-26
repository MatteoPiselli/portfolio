import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { experienceCategories } from "@/data/experiences";
import DashList from "@/components/ui/DashList";
import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import TagList from "@/components/ui/TagList";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Experience } from "@/types";

function ExperienceRow({ experience, locale }: { experience: Experience; locale: Locale }) {
  const dictionary = getDictionary(locale);
  const t = dictionary.experiences;
  const { title, company, logo, preview, period, tasks, stack, url } = experience;

  return (
    <li className="grid gap-4 py-8 md:grid-cols-[180px_1fr] md:gap-8">
      <p className="font-mono text-[13px] text-secondary md:pt-2.5">{period[locale]}</p>

      <article>
        <div className="flex items-center gap-4">
          <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-line bg-white">
            <Image src={logo} alt={t.logoAlt(company)} fill sizes="40px" className="object-contain p-1" />
          </div>
          <div>
            <h4 className="text-lg font-medium">{title[locale]}</h4>
            <p className="text-[15px] text-secondary">{company}</p>
          </div>
        </div>

        <DashList items={tasks[locale]} className="mt-5" />

        <div className="mt-5">
          <TagList items={stack} label={dictionary.techStack} />
        </div>

        <ExternalLink
          href={url}
          className="group mt-6 inline-flex items-center gap-3 rounded-lg text-sm text-accent"
        >
          <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-md border border-line">
            <Image src={preview} alt="" fill sizes="80px" className="object-cover" />
          </span>
          <span className="group-hover:underline">
            {t.visitSite(company)}
            <FiArrowUpRight aria-hidden size={16} className="ml-1 inline align-[-3px]" />
          </span>
        </ExternalLink>
      </article>
    </li>
  );
}

export default function Experiences({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).experiences;

  return (
    <Section
      id="experiences"
      title={t.title}
      subtitle={t.subtitle}
    >
      {experienceCategories.map(({ name, experiences }) => (
        <div key={name.fr}>
          <h3 className="text-sm font-medium text-secondary">{name[locale]}</h3>
          <ol className="mt-4 divide-y divide-line border-y border-line">
            {experiences.map((experience) => (
              <ExperienceRow key={experience.company} experience={experience} locale={locale} />
            ))}
          </ol>
        </div>
      ))}
    </Section>
  );
}
