# Pasandu Vihansith

Portfolio of Pasandu Vihansith, full-stack developer in Sri Lanka:
https://portfolio-pasandu-vihansith.vercel.app

Next.js, TypeScript and Material UI, exported as static HTML.

## Run it

```bash
npm install
npm run dev
```

## Change it

- Jobs, projects, skills and contact details: `src/content/profile.ts`
- Colours and type: `design-system/`
- Page titles, structured data and the route list: `src/lib/seo.ts`

When you add a page, add it to `ROUTES` in `src/lib/seo.ts` and to
`public/sitemap.xml`. A test fails if they differ.

Before pushing, run `npm run quality`, then `npm run build` and
`npm run check:links`.

## Updating the CV

The PDF is the `/resume` page, printed. After changing `profile.ts`, run
`npm run dev`, open http://localhost:3000/resume in Chrome, print to PDF
(A4, no headers or footers) and save it over `public/Pasandu_Vihansith_CV.pdf`.

## Hosting

Vercel runs `npm run build` and serves the `build` folder. `next.config.mjs`
exports to that folder on purpose, so leave `output`, `distDir` and
`trailingSlash` as they are.

## Credits

Started from [next-web-site-template](https://github.com/saga95/next-web-site-template)
(MIT, copyright 2024 saga95). See `THIRD_PARTY_NOTICES.md`.
