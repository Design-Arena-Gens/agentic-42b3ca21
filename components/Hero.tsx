import Link from "next/link";
import { Icons } from "./Icons";

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden border border-white/15 bg-white/[0.02] p-10 shadow-[0_0_80px_rgba(56,189,248,0.08)] backdrop-blur md:p-14">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.16),_transparent_55%)]" />
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-slate-200">
            Available for new collaborations
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <h1 className="text-pretty text-4xl font-semibold leading-tight text-white md:text-5xl">
            Crafting immersive web experiences that feel effortless and perform brilliantly.
          </h1>
          <p className="text-lg text-slate-300/90 md:text-xl">
            I’m Avery Holt, a senior web developer specializing in Next.js, product design systems, and motion-rich interfaces. I partner with product teams to translate ambitious ideas into responsive, accessible, and lovable experiences.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:shadow-indigo-500/30"
            >
              View featured work
              <Icons.arrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/25 hover:text-white"
            >
              Let’s build together
            </Link>
          </div>
        </div>
        <ul className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.25em] text-slate-400/90">
          {["Next.js", "Typescript", "React", "Design Systems", "Framer Motion"].map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
