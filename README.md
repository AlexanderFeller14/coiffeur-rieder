# Coiffure Rieder Website (Next.js + Tailwind)

Conversion-optimierte Unternehmenswebsite auf Basis von Next.js App Router, TypeScript und Tailwind CSS.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Playwright E2E Tests

## Lokal starten

```bash
npm install
npm run dev
```

Die Seite läuft dann unter `http://localhost:3000`.

## Qualität prüfen

```bash
npm run lint
npm run build
npm run test:e2e
```

Playwright HTML Report:

```bash
npx playwright show-report
```

## Vercel Deploy (direkter Flow)

1. Code in dein GitHub-Repository pushen.
2. In Vercel auf **New Project** klicken.
3. GitHub-Repository importieren.
4. Framework automatisch als **Next.js** erkennen lassen.
5. Falls nötig Environment Variables aus `.env.example` setzen.
6. Auf **Deploy** klicken.
7. Optional Domain verbinden:
   - In Vercel unter `Project > Settings > Domains` Domain eintragen.
   - Beim DNS-Provider A/CNAME-Einträge gemäß Vercel-Anweisung setzen.

## Wichtige Pfade

- Startseite: `/`
- Leistungen: `/leistungen`
- Salon: `/salon`
- Über uns: `/ueber-uns`
- Kontakt: `/kontakt`
- Impressum: `/impressum`
- Datenschutz: `/datenschutz`
