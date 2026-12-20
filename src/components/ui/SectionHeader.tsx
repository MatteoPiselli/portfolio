interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <>
      <h2 className="mb-8 text-3xl font-bold md:text-4xl">{title}</h2>
      <p className="text-center text-lg text-secondary">{subtitle}</p>
    </>
  );
}
