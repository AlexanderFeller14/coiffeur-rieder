import Link from "next/link";
import { SectionTitle } from "@/components/section-title";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{siteConfig.hero.eyebrow}</p>
            <h1 className="animate-fade-up text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">{siteConfig.hero.title}</h1>
            <p className="max-w-2xl text-lg text-white/80">{siteConfig.hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://coiffure-rieder.hairlist.ch/termin"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand/90"
              >
                Jetzt Termin buchen
              </a>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/5"
              >
                Direkt anrufen
              </a>
            </div>
          </div>
          <div className="rounded-3xl border border-white/15 bg-surface/80 p-7 shadow-card">
            <h2 className="text-2xl text-white">Öffnungszeiten</h2>
            <ul className="mt-4 space-y-3 text-white/80">
              {siteConfig.openingHours.map((slot) => (
                <li key={slot.days} className="flex items-center justify-between gap-4 border-b border-white/10 pb-2 text-sm">
                  <span>{slot.days}</span>
                  <span className="font-medium text-white">{slot.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-white/70">
              {siteConfig.address.street}, {siteConfig.address.zip} {siteConfig.address.city}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionTitle eyebrow="Leistungen" title="Alles für deinen Haar-Look">
          Von klassischem Schnitt bis Haarverlängerung: Wir verbinden Beratung, Technik und Stil zu Ergebnissen, die zu dir passen.
        </SectionTitle>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => (
            <article key={service.title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-xl text-white">{service.title}</h3>
              <p className="mt-3 text-sm text-white/75">{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Vertrauen</p>
            <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl">Persönliche Beratung statt Schnellabfertigung</h2>
            <p className="text-white/75">
              Wir nehmen uns Zeit für deinen Wunschlook und setzen auf klare Empfehlungen, die zu deinem Alltag und deiner Haarstruktur passen.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/standort" className="rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:bg-white/5">
              Standort ansehen
            </Link>
            <Link href="/ueber-uns" className="rounded-full border border-white/20 px-5 py-2 text-sm text-white transition hover:bg-white/5">
              Team kennenlernen
            </Link>
            <Link href="/kontakt" className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand/90">
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
