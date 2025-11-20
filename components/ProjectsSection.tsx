import { projects } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function ProjectsSection() {
  return (
    <section id="projects" className="space-y-10">
      <SectionHeading
        eyebrow="Projects"
        title="Selected collaborations"
        description="Adaptable product work across marketing, SaaS dashboards, and tooling with global audiences."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
