import type { ReactNode } from "react";

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
};

export function SectionTitle({ eyebrow, title, children }: SectionTitleProps) {
  return (
    <div className="max-w-3xl space-y-3">
      {eyebrow ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p> : null}
      <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl">{title}</h2>
      {children ? <p className="text-white/75">{children}</p> : null}
    </div>
  );
}
