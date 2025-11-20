import { experience } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="space-y-10">
      <SectionHeading
        eyebrow="Experience"
        title="Shaping teams & shipping outcomes"
        description="Product-minded leadership across agency and startup environments with a focus on measurable impact."
      />
      <ol className="relative space-y-8 border-l border-white/15 pl-6">
        {experience.map((role) => (
          <li key={role.company} className="space-y-4">
            <span className="absolute -left-[9px] mt-1 h-2.5 w-2.5 rounded-full bg-gradient-to-br from-sky-400 to-violet-500" />
            <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
              <h3 className="text-xl font-semibold text-white">
                {role.title}
                <span className="text-slate-400"> · {role.company}</span>
              </h3>
              <span className="text-sm font-medium uppercase tracking-[0.25em] text-slate-400">
                {role.period}
              </span>
            </div>
            <ul className="space-y-2 text-sm text-slate-300/90 md:text-base">
              {role.achievements.map((achievement) => (
                <li key={achievement} className="leading-relaxed">
                  {achievement}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
