import Link from "next/link";
import { siteConfig } from "@/lib/site";

const navItems = [
  { href: "/", label: "Start" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/standort", label: "Standort" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-base/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight text-white">
          {siteConfig.name}
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-white/80 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={siteConfig.phoneHref}
            className="hidden rounded-full border border-white/20 px-4 py-2 text-sm text-white transition hover:border-white/50 hover:bg-white/5 sm:inline-flex"
          >
            Anrufen
          </a>
          <a
            href="https://coiffure-rieder.hairlist.ch/termin"
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-full bg-brand px-4 py-2 text-sm font-medium text-white shadow-glow transition hover:scale-[1.01] hover:bg-brand/90"
          >
            Termin buchen
          </a>
        </div>
      </div>
      <nav aria-label="Mobile Navigation" className="border-t border-white/10 md:hidden">
        <div className="mx-auto flex w-full max-w-6xl gap-4 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-sm text-white/80 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
