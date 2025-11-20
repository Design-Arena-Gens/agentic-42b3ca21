import Link from "next/link";
import { SectionHeading } from "./SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="space-y-8">
      <SectionHeading
        eyebrow="Contact"
        title="Let’s bring your next chapter to the web"
        description="Have a project, product sprint, or design system in mind? Share a few details and I’ll reply within two business days."
      />
      <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
        <form className="space-y-4 rounded-xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_80px_-40px_rgba(14,165,233,0.45)]">
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Name</span>
            <input
              type="text"
              name="name"
              placeholder="How should I address you?"
              className="mt-2 w-full rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@company.com"
              className="mt-2 w-full rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
              required
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">Project details</span>
            <textarea
              name="message"
              rows={4}
              placeholder="Share your goals, scope, and timing."
              className="mt-2 w-full rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40"
              required
            />
          </label>
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:shadow-indigo-500/30"
          >
            Send message
            <span className="text-lg">→</span>
          </button>
          <p className="text-xs text-slate-500">
            This demo form does not send data. Reach out directly at <a href="mailto:hello@averyholt.dev" className="text-sky-300 underline">hello@averyholt.dev</a>.
          </p>
        </form>
        <div className="flex flex-col justify-between gap-6 rounded-xl border border-white/10 bg-white/[0.02] p-6 text-sm text-slate-200">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Ways to collaborate</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400" />
                <div>
                  <p className="font-medium">Fractional product engineering</p>
                  <p className="text-slate-400">Embed quickly, ship production outcomes, and mentor your team in the process.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-indigo-400" />
                <div>
                  <p className="font-medium">Design system accelerators</p>
                  <p className="text-slate-400">Audit, codify, and deploy reusable UI foundations across products.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-rose-400" />
                <div>
                  <p className="font-medium">Interactive marketing builds</p>
                  <p className="text-slate-400">Tell high-converting stories with motion and performance at the core.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="space-y-2 text-slate-400">
            <p className="font-semibold text-white">Prefer async?</p>
            <Link href="mailto:hello@averyholt.dev" className="text-sky-300 transition hover:text-sky-200">
              hello@averyholt.dev
            </Link>
            <Link href="https://cal.com/avery-holt/discovery" className="block text-sky-300 transition hover:text-sky-200">
              cal.com/avery-holt
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
