import type { Metadata } from "next";
import { SectionTitle } from "@/components/section-title";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung nach revDSG für die Website von Coiffure Rieder.",
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Datenschutz" title="Datenschutzerklärung (revDSG)" />
      <article className="mt-8 space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 text-white/80">
        <section>
          <h1 className="text-2xl text-white">1. Verantwortliche Stelle</h1>
          <p className="mt-2">{siteConfig.legalName}</p>
          <p>{siteConfig.address.street}</p>
          <p>
            {siteConfig.address.zip} {siteConfig.address.city}, Schweiz
          </p>
          <p>E-Mail: {siteConfig.email}</p>
          <p>Telefon: {siteConfig.phoneDisplay}</p>
        </section>

        <section>
          <h2 className="text-xl text-white">2. Bearbeitung von Personendaten</h2>
          <p className="mt-2">
            Wir bearbeiten Personendaten im Einklang mit dem revidierten Datenschutzgesetz der Schweiz (revDSG), soweit dies für den Betrieb unserer Website, die Kommunikation sowie die Bearbeitung von Terminanfragen erforderlich ist.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">3. Kontaktanfragen</h2>
          <p className="mt-2">
            Wenn du uns per Formular, E-Mail oder Telefon kontaktierst, bearbeiten wir die von dir mitgeteilten Daten zur Beantwortung deiner Anfrage und zur Terminorganisation.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">4. Hosting und Server-Logfiles</h2>
          <p className="mt-2">
            Diese Website wird auf Infrastruktur von Vercel gehostet. Beim Aufruf der Website können technisch notwendige Logdaten (z. B. IP-Adresse, Datum/Uhrzeit, aufgerufene Seite, Browser-Informationen) verarbeitet werden, um Stabilität und Sicherheit zu gewährleisten.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">5. Weitergabe an Dritte</h2>
          <p className="mt-2">Eine Weitergabe von Personendaten erfolgt nur, wenn dies gesetzlich erlaubt ist oder zur Erfüllung unserer Leistungen erforderlich ist.</p>
        </section>

        <section>
          <h2 className="text-xl text-white">6. Aufbewahrungsdauer</h2>
          <p className="mt-2">
            Personendaten werden so lange aufbewahrt, wie dies für den jeweiligen Zweck nötig ist oder gesetzliche Aufbewahrungspflichten bestehen.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">7. Rechte betroffener Personen</h2>
          <p className="mt-2">
            Du hast im Rahmen des anwendbaren Datenschutzrechts insbesondere das Recht auf Auskunft, Berichtigung und gegebenenfalls Löschung deiner Daten. Anfragen kannst du an die oben genannte Kontaktadresse richten.
          </p>
        </section>

        <section>
          <h2 className="text-xl text-white">8. Änderungen</h2>
          <p className="mt-2">Wir können diese Datenschutzerklärung bei Bedarf anpassen. Es gilt die jeweils auf dieser Website veröffentlichte Version.</p>
        </section>
      </article>
    </section>
  );
}
