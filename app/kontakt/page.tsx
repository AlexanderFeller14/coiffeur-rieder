import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionTitle } from "@/components/section-title";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Kontakt und Terminanfrage für Coiffure Rieder in Biberist.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionTitle eyebrow="Kontakt" title="Termin buchen oder direkt anrufen" />
          <div className="mt-8 space-y-4 text-white/80">
            <p>
              <strong className="text-white">Online buchen:</strong>{" "}
              <a
                href="https://coiffure-rieder.hairlist.ch/termin"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                coiffure-rieder.hairlist.ch/termin
              </a>
            </p>
            <p>
              <strong className="text-white">Telefon:</strong>{" "}
              <a href={siteConfig.phoneHref} className="hover:text-white">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p>
              <strong className="text-white">E-Mail:</strong>{" "}
              <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </a>
            </p>
            <p>
              <strong className="text-white">Adresse:</strong> {siteConfig.address.street}, {siteConfig.address.zip} {siteConfig.address.city}
            </p>
          </div>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
            <h2 className="text-xl text-white">Öffnungszeiten</h2>
            <ul className="mt-3 space-y-2 text-sm text-white/75">
              {siteConfig.openingHours.map((slot) => (
                <li key={slot.days} className="flex justify-between gap-3">
                  <span>{slot.days}</span>
                  <span className="text-white">{slot.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-surface/70 p-6 shadow-card">
          <h1 className="text-3xl text-white">Kontaktformular</h1>
          <p className="mt-2 text-white/75">Wir melden uns in der Regel innerhalb von einem Arbeitstag.</p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
