import { testimonials } from "@/lib/content";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="space-y-10">
      <SectionHeading
        eyebrow="Testimonials"
        title="Partners on the journey"
        description="Relationships built on empathy, craft, and consistent follow-through."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <blockquote
            key={testimonial.author}
            className="relative flex flex-col gap-4 overflow-hidden border border-white/10 bg-white/[0.04] p-8 text-slate-200 shadow-inner"
          >
            <div className="absolute inset-x-0 -top-20 h-40 bg-[radial-gradient(circle,_rgba(59,130,246,0.25),_transparent_60%)]" />
            <p className="relative text-lg leading-relaxed text-slate-100">“{testimonial.quote}”</p>
            <footer className="relative text-sm text-slate-400">
              <span className="font-semibold text-white">{testimonial.author}</span>
              <span className="block text-xs uppercase tracking-[0.25em]">
                {testimonial.role}
              </span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
