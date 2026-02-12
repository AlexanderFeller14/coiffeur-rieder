import type { Metadata } from "next";
import { SectionTitle } from "@/components/section-title";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum der Website von Coiffure Rieder gemäss Schweizer Anforderungen.",
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Impressum" title="Rechtliche Angaben" />
      <div className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80">
        <section>
          <h1 className="text-2xl text-white">Anbieterin</h1>
          <p className="mt-2">{siteConfig.legalName}</p>
          <p>{siteConfig.address.street}</p>
          <p>
            {siteConfig.address.zip} {siteConfig.address.city}, Schweiz
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">Kontakt</h2>
          <p className="mt-2">Telefon: {siteConfig.phoneDisplay}</p>
          <p>E-Mail: {siteConfig.email}</p>
        </section>

        <section>
          <h2 className="text-xl text-white">Inhalt der Website</h2>
          <p className="mt-2">
            Die Inhalte dieser Website wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität wird jedoch keine Gewähr übernommen.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">Urheberrechte</h2>
          <p className="mt-2">
            Sämtliche Inhalte, Bilder und Texte auf dieser Website unterliegen dem Urheberrecht. Jede Verwendung ausserhalb der gesetzlichen Schranken bedarf der vorgängigen Zustimmung der Rechteinhaberin.
          </p>
        </section>
      </div>
    </section>
  );
}
