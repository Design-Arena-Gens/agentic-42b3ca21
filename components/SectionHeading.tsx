import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2 text-balance">
      {eyebrow ? (
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-3xl font-semibold text-white md:text-4xl">
        <span className="bg-gradient-to-r from-sky-400 via-indigo-300 to-rose-300 bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {description ? (
        <p className="max-w-2xl text-base text-slate-300/90 md:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
