import type { Metadata } from "next";

export const siteConfig = {
  name: "Coiffure Rieder",
  legalName: "Coiffure Rieder",
  description:
    "Bei uns wird die individuelle und persönliche Beratung und Bedienung gross geschrieben. Lassen Sie Sich bei einem gemütlichen Ambiente, exklusiv und zeitgerecht verschönern.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.coiffure-rieder.ch",
  phoneDisplay: "032 672 26 04",
  phoneHref: "tel:+41326722604",
  email: "coiffure.rieder@bluewin.ch",
  address: {
    street: "Hauptstrasse 36",
    zip: "4562",
    city: "Biberist",
    country: "CH",
  },
  openingHours: [
    { days: "Montag", time: "Geschlossen" },
    { days: "Dienstag", time: "09:00 - 18:00" },
    { days: "Mittwoch", time: "08:00 - 18:00" },
    { days: "Donnerstag", time: "08:00 - 18:00" },
    { days: "Freitag", time: "08:00 - 18:00" },
    { days: "Samstag", time: "08:00 - 16:00" },
  ],
  hero: {
    eyebrow: "Exklusiv - persönlich - individuell",
    title: "Zeitgerechte Looks mit persönlicher Beratung in Biberist",
    subtitle:
      "Coiffure Rieder steht für individuelle Beratung und Bedienung in gemütlichem Ambiente.",
  },
  services: [
    {
      title: "Damen",
      text: "Typgerechte Haarschnitte und Styling für individuelle Looks.",
    },
    {
      title: "Herren",
      text: "Saubere Schnitte und gepflegte Stylings für jeden Tag.",
    },
    {
      title: "Kinder",
      text: "Kinderfreundliche Haarschnitte mit ruhiger Betreuung.",
    },
    {
      title: "Extensions",
      text: "Haarverlängerungen für mehr Länge und Volumen.",
    },
  ],
  team: [
    {
      name: "Daniel Rieder",
      role: "Eidg.dipl. Damen- & Herrencoiffeur, Geschäftsinhaber",
      text: "Leitet Coiffure Rieder und steht für präzise, zeitgerechte Looks mit persönlicher Beratung.",
    },
    {
      name: "Vanessa Meier",
      role: "Dipl. Damen- & Herrencoiffeuse EFZ, Hairextensions",
      text: "Fokussiert auf individuelle Stylings und professionelle Hairextensions.",
    },
  ],
} as const;

const titleBase = `${siteConfig.name} | Coiffeur in ${siteConfig.address.city}`;

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: titleBase,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    title: titleBase,
    description: siteConfig.description,
    type: "website",
    locale: "de_CH",
    siteName: siteConfig.name,
    url: siteConfig.url,
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  alternates: {
    canonical: "/",
  },
};

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: siteConfig.name,
    image: `${siteConfig.url}/og-image.svg`,
    url: siteConfig.url,
    telephone: "+41326722604",
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      postalCode: siteConfig.address.zip,
      addressLocality: siteConfig.address.city,
      addressCountry: siteConfig.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Tuesday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "16:00",
      },
    ],
    areaServed: "Biberist",
    sameAs: [],
  };
}
