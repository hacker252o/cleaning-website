type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
};

export function SectionHeader({ eyebrow, title, children }: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow ? (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blossom-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl font-bold text-ink md:text-5xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-4 text-base leading-7 text-ink/70 md:text-lg">
          {children}
        </p>
      ) : null}
    </div>
  );
}
