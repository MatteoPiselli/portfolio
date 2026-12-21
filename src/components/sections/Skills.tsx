import { skillCategories } from "@/data/skills";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-screen w-full items-center justify-center bg-surface px-4"
    >
      <div className="relative z-10 flex flex-col items-center justify-center text-main">
        <SectionHeader
          title="Stack Technique"
          subtitle="La stack technique avec laquelle je crée mes applications web & mobile"
        />
        <div className="mt-24 grid w-full max-w-6xl grid-cols-1 gap-16 md:grid-cols-3 2xl:max-w-7xl 2xl:grid-cols-6 2xl:gap-8">
          {skillCategories.map(({ name, skills }) => (
            <div key={name} className="flex min-w-[170px] flex-col items-center">
              <h3 className="mb-12 text-xl font-bold md:w-full md:pl-2 md:text-left">
                {name}
              </h3>
              <ul className="flex flex-col gap-8 text-4xl text-secondary md:w-full">
                {skills.map(({ name: skillName, icon: Icon, iconClassName = "" }) => (
                  <li key={skillName} className="flex w-full items-center gap-4">
                    <Icon aria-hidden className={`text-main ${iconClassName}`} />
                    <span className="mt-1 text-base whitespace-nowrap">{skillName}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
