import type { Metadata } from "next";
import Link from "next/link";
import { SectionTitle } from "@/components/section-title";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leistungen",
  description: "Damen, Herren, Kinder und Extensions bei Coiffure Rieder in Biberist.",
  alternates: { canonical: "/leistungen" },
};

export default function LeistungenPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Leistungen" title="Schnitt, Farbe und Styling mit Anspruch">
        Wir beraten dich individuell und setzen deinen Look mit präzisem Handwerk um.
      </SectionTitle>
      <h1 className="sr-only">Leistungen von Coiffure Rieder</h1>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {siteConfig.services.map((service) => (
          <article key={service.title} className="rounded-3xl border border-white/10 bg-surface/60 p-6 shadow-card">
            <h2 className="text-2xl text-white">{service.title}</h2>
            <p className="mt-3 text-white/80">{service.text}</p>
            <Link href="/kontakt" className="mt-5 inline-flex text-sm font-semibold text-accent transition hover:text-accent/80">
              Termin für {service.title.toLowerCase()} buchen
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
