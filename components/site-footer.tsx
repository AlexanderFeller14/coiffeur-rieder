import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-base/60">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-serif text-xl text-white">{siteConfig.name}</p>
          <p className="mt-3 max-w-sm text-sm text-white/70">
            Persönlicher Coiffeur-Salon in Biberist für Damen, Herren und Kinder mit Fokus auf Beratung, Qualität und modernes Handwerk.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/80">Kontakt</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              {siteConfig.address.street}, {siteConfig.address.zip} {siteConfig.address.city}
            </li>
            <li>
              <a href={siteConfig.phoneHref} className="transition hover:text-white">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="transition hover:text-white">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-white/80">Rechtliches</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <Link href="/standort" className="transition hover:text-white">
                Standort
              </Link>
            </li>
            <li>
              <Link href="/impressum" className="transition hover:text-white">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="transition hover:text-white">
                Datenschutzerklärung
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
