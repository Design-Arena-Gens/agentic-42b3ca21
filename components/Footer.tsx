import Link from "next/link";
import { navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 pt-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 pb-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
            Avery Holt / Web Developer
          </p>
          <p className="max-w-sm text-slate-400">
            Building vivid product stories that move businesses forward. Based in Portland, partnering globally.
          </p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <nav className="flex flex-wrap justify-end gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Avery Holt. Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}
