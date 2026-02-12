import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionTitle } from "@/components/section-title";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Über uns",
  description: "Lerne Daniel Rieder und Vanessa Meier vom Team Coiffure Rieder in Biberist kennen.",
  alternates: { canonical: "/ueber-uns" },
};

export default function UeberUnsPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionTitle eyebrow="Über uns" title="Coiffure Rieder: Persönlich, erfahren, nah">
        Das Team von Coiffure Rieder verbindet Fachkompetenz mit individueller Beratung und zeitgerechtem Handwerk.
      </SectionTitle>
      <h1 className="sr-only">Über Coiffure Rieder</h1>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {siteConfig.team.map((member) => {
          const imageSrc =
            member.name === "Daniel Rieder" ? "/team-daniel-rieder.png" : "/team-vanessa-meier.png";

          return (
            <article
              key={member.name}
              className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-6 shadow-card"
            >
              <div className="mx-auto w-fit rounded-2xl border border-white/10 bg-base/40 p-2">
                <div className="relative h-[220px] w-[148px] overflow-hidden rounded-xl">
                <Image
                  src={imageSrc}
                  alt={`Porträt von ${member.name}`}
                  fill
                  className="object-cover object-top"
                  sizes="148px"
                />
                </div>
              </div>
              <h2 className="mt-5 text-center text-2xl text-white">{member.name}</h2>
              <p className="mt-1 text-center text-sm font-medium uppercase tracking-wide text-accent">{member.role}</p>
              <p className="mx-auto mt-4 max-w-sm text-center text-white/80">{member.text}</p>
            </article>
          );
        })}
      </div>
      <div className="mt-10 rounded-2xl border border-white/10 bg-surface/70 p-6">
        <h2 className="text-2xl text-white">Dein Vorteil bei uns</h2>
        <ul className="mt-4 space-y-3 text-white/80">
          <li>Typgerechte Beratung statt Standardlösung</li>
          <li>Handwerkliche Präzision bei Damen- und Herrencoiffure</li>
          <li>Spezialisierung auf Hairextensions im Team</li>
        </ul>
        <Link href="/kontakt" className="mt-6 inline-flex rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand/90">
          Kennenlerntermin buchen
        </Link>
      </div>
    </section>
  );
}
