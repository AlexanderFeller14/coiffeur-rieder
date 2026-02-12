import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Salon",
  description: "Impressionen aus dem Salon von Coiffure Rieder in Biberist.",
  alternates: { canonical: "/salon" },
};

const heroImage = {
  src: "/salon-ref-9800.png",
  alt: "Empfangsbereich und Innenraum im Salon von Coiffure Rieder",
} as const;

const gallery = [
  { src: "/salon-ref-10424.png", alt: "Pflegebereich und Produkteregal im Salon" },
  { src: "/salon-ref-9784.png", alt: "Heller Stylingbereich mit mehreren Plätzen" },
  { src: "/salon-ref-10425.png", alt: "Detailaufnahme des Wartebereichs mit Sessel" },
  { src: "/salon-ref-10426.png", alt: "Waschplätze im Salon" },
  { src: "/salon-ref-9891.png", alt: "Kaffee-Service für Kundinnen und Kunden" },
] as const;

function SalonImageCard({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <article className={`group overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-card ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1200}
        unoptimized
        priority={priority}
        loading={priority ? "eager" : "eager"}
        className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
      />
    </article>
  );
}

export default function SalonPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-surface/75 via-surface/50 to-base/80 p-8 sm:p-10">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent/20 blur-2xl" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Salon</p>
        <h1 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-white sm:text-5xl">
          Impressionen aus unserem Salon in Biberist
        </h1>
        <p className="mt-4 max-w-2xl text-white/80">
          Neu aufgebaute Galerie mit den Bildern der Referenzseite, jedes Motiv nur einmal.
        </p>
      </section>

      <section className="mt-10">
        <SalonImageCard src={heroImage.src} alt={heroImage.alt} priority className="mx-auto max-w-5xl" />
      </section>

      <section className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {gallery.map((item, index) => (
          <SalonImageCard
            key={item.src}
            src={item.src}
            alt={item.alt}
            className={
              index === 0
                ? "sm:col-span-2 lg:col-span-4"
                : index === 1
                  ? "lg:col-span-2"
                  : index === 2
                    ? "lg:col-span-2"
                    : index === 3
                      ? "lg:col-span-2"
                      : "sm:col-span-2 lg:col-span-2"
            }
          />
        ))}
      </section>

      <section className="mt-10 rounded-3xl border border-white/10 bg-surface/60 p-6 text-center">
        <h2 className="text-2xl text-white">Dein Termin im Salon</h2>
        <p className="mt-3 text-white/80">Sichere dir deinen Wunschtermin online oder ruf uns direkt an.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="https://coiffure-rieder.hairlist.ch/termin"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-brand/90"
          >
            Jetzt Termin buchen
          </a>
          <a
            href={siteConfig.phoneHref}
            className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/5"
          >
            Direkt anrufen
          </a>
          <Link
            href="/kontakt"
            className="rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/5"
          >
            Kontakt
          </Link>
        </div>
      </section>
    </div>
  );
}
