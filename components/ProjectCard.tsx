import Link from "next/link";
import type { ComponentProps } from "react";
import type { ProjectEntry } from "@/lib/content";
import { Icons } from "./Icons";

const badgeStyles = "rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200";

export function ProjectCard({
  project,
  className = "",
}: ComponentProps<"article"> & { project: ProjectEntry }) {
  return (
    <article
      className={`group relative flex flex-col gap-6 overflow-hidden border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_30px_80px_-20px_rgba(56,189,248,0.35)] ${className}`.trim()}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.35em] text-slate-400/90">
        <span>{project.year}</span>
        {project.featured ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[0.6rem] text-slate-100">
            Featured Build
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          </span>
        ) : null}
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-semibold text-white">
          {project.title}
        </h3>
        <p className="text-sm font-medium uppercase tracking-[0.35em] text-slate-400">
          {project.summary}
        </p>
        <p className="text-base text-slate-300/95">{project.description}</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li key={tech} className={badgeStyles}>
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3">
        <Link
          href={project.primaryLink.href}
          target={project.primaryLink.href.startsWith("http") ? "_blank" : undefined}
          rel={project.primaryLink.href.startsWith("http") ? "noopener noreferrer" : undefined}
          className="group/cta inline-flex items-center gap-2 rounded-full bg-white text-sm font-semibold text-slate-900 px-5 py-2.5 transition hover:bg-slate-100"
        >
          {project.primaryLink.label}
          <Icons.arrowUpRight className="h-4 w-4 transition group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </Link>
        {project.secondaryLink ? (
          <Link
            href={project.secondaryLink.href}
            target={project.secondaryLink.href.startsWith("http") ? "_blank" : undefined}
            rel={project.secondaryLink.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/35 hover:text-white"
          >
            {project.secondaryLink.label}
          </Link>
        ) : null}
      </div>
    </article>
  );
}
