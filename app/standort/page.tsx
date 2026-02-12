import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Standort",
  description: "Standort und Anfahrt zu Coiffure Rieder an der Hauptstrasse 36 in 4562 Biberist.",
  alternates: { canonical: "/standort" },
};

const mapsPageUrl =
  "https://www.google.ch/maps/place/Coiffure+Rieder/@47.1823401,7.5608298,17z/data=!3m1!4b1!4m2!3m1!1s0x478e28382abccc73:0xcc319aa4d38d644a";
const mapsEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5423.490143738773!2d7.557096179785031!3d47.182427629595985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478e28382abccc73%3A0xcc319aa4d38d644a!2sCoiffure+Rieder!5e0!3m2!1sde!2sus!4v1447854850401";
const planPdfUrl = "https://www.coiffure-rieder.ch/index_htm_files/Situationsplan.pdf";

export default function StandortPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-surface/75 via-surface/50 to-base/80 p-8 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Standort</p>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-white sm:text-5xl">So findest du uns in Biberist</h1>
        <p className="mt-4 max-w-2xl text-white/80">
          {siteConfig.name} · Damen - Herren - Kinder - Hair Extensions · {siteConfig.address.street}, {siteConfig.address.zip}{" "}
          {siteConfig.address.city}
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-card">
          <div className="relative h-[320px] w-full sm:h-[420px]">
            <iframe
              src={mapsEmbedUrl}
              title="Google Maps Standort Coiffure Rieder"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </article>

        <aside className="rounded-3xl border border-white/10 bg-surface/60 p-6">
          <h2 className="text-2xl text-white">Adresse & Kontakt</h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li>
              <span className="text-white">Coiffure Rieder</span>
            </li>
            <li>Damen - Herren - Kinder - Hair Extensions</li>
            <li>
              {siteConfig.address.street}
              <br />
              {siteConfig.address.zip} {siteConfig.address.city}
            </li>
            <li>
              <a href={siteConfig.phoneHref} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                +41 (0)32 672 26 04
              </a>
            </li>
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={mapsPageUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand/90"
            >
              In Google Maps öffnen
            </a>
            <a
              href={planPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-5 py-2 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/5"
            >
              Karte drucken (PDF)
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
