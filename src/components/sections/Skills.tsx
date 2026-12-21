import { FiChevronRight } from "react-icons/fi";
import { skillCategories } from "@/data/skills";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-screen w-full items-center justify-center bg-surface px-4 py-24"
    >
      <div className="relative z-10 flex w-full flex-col items-center text-main">
        <SectionHeader
          title="Stack Technique"
          subtitle="La stack technique avec laquelle je crée mes applications web & mobile"
        />
        <ol className="mt-16 grid w-full max-w-md grid-cols-1 gap-6 md:mt-24 lg:max-w-5xl lg:grid-cols-3 lg:[--cards-gap:--spacing(7)] lg:gap-(--cards-gap)">
          {skillCategories.map(({ name, description, skills }, index) => (
            <li
              key={name}
              className="relative flex flex-col rounded-2xl border border-input-border bg-card p-7"
            >
              <div aria-hidden className="flex items-center justify-between">
                <span className="h-1 w-9 rounded-full bg-accent" />
                <span className="text-sm text-secondary">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-bold">{name}</h3>
              <p className="mt-2 text-sm text-secondary">{description}</p>
              <ul className="mt-6 flex flex-col gap-5 border-t border-input-border pt-6">
                {skills.map(({ name: skillName, icon: Icon, onBadge }) => (
                  <li key={skillName} className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className={`flex size-7 shrink-0 items-center justify-center text-main ${onBadge ? "rounded-full bg-inverse" : ""}`}
                    >
                      <Icon className={onBadge ? "size-4" : "size-7"} />
                    </span>
                    <span>{skillName}</span>
                  </li>
                ))}
              </ul>
              {index < skillCategories.length - 1 && (
                // Flèche décorative centrée dans l'écart entre deux cartes (à partir de lg)
                <span
                  aria-hidden
                  className="absolute top-1/2 left-full z-10 ml-[calc(var(--cards-gap)/2)] hidden size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-input-border bg-badge text-accent lg:flex"
                >
                  <FiChevronRight />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
