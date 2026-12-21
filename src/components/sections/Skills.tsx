import { skillCategories } from "@/data/skills";
import Section from "@/components/ui/Section";

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Stack technique"
      subtitle="Les outils avec lesquels je construis, de l'interface au déploiement"
    >
      {/* Un seul panneau découpé par des filets : les trois couches se lisent comme un tout */}
      <ol className="grid divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {skillCategories.map(({ name, description, skills }) => (
          <li key={name} className="p-6 md:p-8">
            <h3 className="text-lg font-medium">{name}</h3>
            <p className="mt-1 text-sm text-secondary">{description}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {skills.map(({ name: skillName, icon: Icon, onBadge }) => (
                <li key={skillName} className="flex items-center gap-3 text-[15px]">
                  <span
                    aria-hidden
                    className={`flex size-5 shrink-0 items-center justify-center text-muted ${onBadge ? "rounded bg-raised" : ""}`}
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
