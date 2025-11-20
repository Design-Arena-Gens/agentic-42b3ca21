import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";

export default function Home() {
  return (
    <div className="relative">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-70">
        <div className="absolute inset-y-0 left-1/2 w-[60vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(59,130,246,0.15),_transparent_60%)] blur-3xl" />
        <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-[radial-gradient(circle,_rgba(236,72,153,0.15),_transparent_60%)] blur-2xl" />
      </div>
      <NavBar />
      <main className="mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-24 pt-16">
        <Hero />
        <section id="about" className="grid gap-10 rounded-2xl border border-white/10 bg-white/[0.03] p-10 md:grid-cols-[1.2fr,0.8fr]">
          <SectionHeading
            eyebrow="About"
            title="I design and build joyful web products"
            description="A multidisciplinary background across product, design, and storytelling helps me bridge strategy with execution and keep stakeholders aligned."
          />
          <div className="space-y-4 text-balance text-sm text-slate-300/95 md:text-base">
            <p>
              Over the last decade I’ve led cross-functional pods shipping marketing sites, SaaS dashboards, and design systems for teams from seed stage to Series D. My sweet spot lives where brand, product, and engineering intersect.
            </p>
            <p>
              I thrive inside ambiguous briefs, use data and research to guide decisions, and keep accessibility, performance, and maintainability at the core. Curious, detail-obsessed, and always iterating.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Focus areas</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>Product-led marketing experiences</li>
                  <li>Design system architecture</li>
                  <li>High-performance frontends</li>
                </ul>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">Currently exploring</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-200">
                  <li>Edge-rendered personalization</li>
                  <li>3D narratives with WebGL</li>
                  <li>AI-assisted design tooling</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
