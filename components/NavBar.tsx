import Link from "next/link";
import { navLinks, socialLinks } from "@/lib/content";
import { Icons } from "./Icons";

export function NavBar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur border-b border-white/10 bg-background/60">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link href="#top" className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-slate-200">
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-sky-500 to-purple-500 transition-all group-hover:scale-125" />
          Avery Holt
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = Icons[link.icon];
            return (
              <Link
                key={link.href}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:-translate-y-0.5 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                <span className="sr-only">{link.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
