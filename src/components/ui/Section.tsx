import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Section de la page : même conteneur, même rythme et même en-tête aligné à gauche partout. */
export default function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-4 border-t border-line py-24 md:py-32">
      <div className="shell">
        <h2 className="text-3xl font-medium tracking-[-0.02em] md:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-xl text-lg/relaxed text-secondary">{subtitle}</p>}
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
