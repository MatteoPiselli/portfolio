import { skillCategories } from "@/data/skills";
import Section from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function Skills({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).skills;

  return (
    <Section
      id="skills"
      title={t.title}
      subtitle={t.subtitle}
    >
      {/* Un seul panneau découpé par des filets : les trois couches se lisent comme un tout */}
      <ol className="grid divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {skillCategories.map(({ name, description, skills }) => (
          <li key={name.fr} className="p-6 md:p-8">
            <h3 className="text-lg font-medium">{name[locale]}</h3>
            <p className="mt-1 text-sm text-secondary">{description[locale]}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {skills.map(({ name: skillName, icon: Icon, onBadge }) => (
                <li key={skillName} className="flex items-center gap-3 text-[15px]">
                  <span
                    aria-hidden
                    className={`flex size-5 shrink-0 items-center justify-center text-secondary ${onBadge ? "rounded bg-raised" : ""}`}
                  >
                    <Icon className={onBadge ? "size-3" : "size-4.5"} />
                  </span>
                  <span>{skillName}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
