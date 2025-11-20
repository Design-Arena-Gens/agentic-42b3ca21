import { skills } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section id="skills" className="space-y-10">
      <SectionHeading
        eyebrow="Toolkit"
        title="Craft across code, systems, and storytelling"
        description="A stack designed for performance, maintainability, and teams that prototype fast."
      />
      <div className="grid grid-cols-2 gap-3 text-sm font-semibold text-slate-200 sm:grid-cols-3 md:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 transition hover:border-white/25 hover:bg-white/[0.08]"
          >
            <span>{skill}</span>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-slate-500">
              {"//"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
