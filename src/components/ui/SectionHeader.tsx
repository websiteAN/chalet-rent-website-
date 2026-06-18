type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
};

export function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <div className="mb-8">
      {eyebrow ? <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-semibold text-inherit md:text-3xl">{title}</h2>
    </div>
  );
}
