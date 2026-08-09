# Marketing Portfolio

A single-page marketing portfolio showcasing campaign work across three brands:

- **Tribe Global Ventures** — Global Growth Program (EDM, brochure, testimonials, events)
- **Nongfu Spring** — Seeking Source Campaign (TVC, influencer, celebrity, events)
- **ParallelU** — Find Your Body Wisdom (podcast, social media, storytelling, events)

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for deployment

```bash
npm run build
npm run preview
```

The `dist/` folder can be deployed to Netlify, Vercel, GitHub Pages, or any static host.

## Customize

- **Copy & campaigns:** Edit `src/data/portfolio.ts`
- **Name, email & LinkedIn:** Edit `profile` in `src/data/portfolio.ts`
- **Images:** Replace files in `public/images/`
