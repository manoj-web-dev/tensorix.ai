# Tensorix.ai website

Static portfolio site built with [Astro](https://astro.build). No backend and no database.
The finished site is about 110 KB.

## Run it

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serves dist/ on http://localhost:4322
```

## Edit content

Almost everything (contact details, services, projects, technologies, pricing, FAQ) is in
`src/data/site.ts`. Lines marked `TODO` still need real details.

Each section is one file in `src/components/`. Colours and type sizes are in `src/styles/global.css`.

## Before going live

- Set the real domain in `astro.config.mjs`, `public/robots.txt` and `company.url`.
- Add a 1200×630 `public/og-image.png` and set `company.ogImage = '/og-image.png'`.
- Replace the placeholder phone, WhatsApp and email.

## Deploy

Vercel, Netlify or Cloudflare Pages: import the folder. Build command `npm run build`, output folder `dist`.
