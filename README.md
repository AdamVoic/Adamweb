# Adam Studija

Individualios interneto svetainių kūrimo studijos „Adam Studija“ interneto svetainė su interaktyvia **Three.js 3D** nešiojamojo kompiuterio ir telefono scena, šešių projektų portfolio galerija, šešiomis paslaugomis, penkių žingsnių darbo eiga, kainodaros paketais, demonstracinių atsiliepimų slankikliu ir `mailto` kontaktų forma.

## Kur pakeisti duomenis?

- **Telefono numeris, el. paštas, nuotrauka, GA4 ID ir Search Console kodas:** `src/data/business.ts`
- **Darbų portfolio (pavadinimai, aprašymai, nuotraukos, tikros nuorodos):** `src/data/projects.ts`
- **Atsiliepimai (demonstraciniai pavyzdžiai ir AI iliustracijos):** `src/data/testimonials.ts`
- **Paslaugos ir darbo eiga:** `src/data/services.ts`
- **Kainodaros paketai:** `src/data/pricing.ts`
- **Logotipas ir favicon:** `public/logo.svg`, `public/favicon.svg`, `src/components/BrandLogo.tsx`

## Lokalus paleidimas

```bash
npm install
npm run build
```

## Publikavimas į Cloudflare Workers

```bash
npm run build
npx wrangler deploy
```

- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`
- **Konfigūracija:** `wrangler.jsonc`
