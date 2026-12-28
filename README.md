Live page: https://pegasus-pdp.vercel.app

# Nike Pegasus 43 – mobile product page

Next.js + Tailwind CSS mobile product page (designed for 375 px wide screens).

## Where the code is

| File | What it does |
| --- | --- |
| `components/Pdp.tsx` | The whole page: image gallery with rating badge, price and offer, color picker, Men's/Women's size grid, tech specs tabs, reviews, sticky action bar |
| `components/PdpSkeleton.tsx` | Skeleton loading screen shown until all images and fonts have loaded |
| `data/product.ts` | Product, colors, reviews and tech specs (sample content) |
| `data/pegasus-43-stock.json` | Size and stock list that drives the size grid |
| `app/globals.css` | Font stack and type scale (two sizes, two weights) |
| `speed-budget.json`, `lighthouse.config.json` | Speed budget and the Slow 4G mobile Lighthouse profile |

## Lighthouse report

Mobile, Slow 4G, measured on the live page on 28 Dec 2026 (Lighthouse 13.9.0, emulated Moto G Power, via PageSpeed Insights).

| Category | Score |
| --- | --- |
| Performance | 99 |
| Accessibility | 91 |
| Best Practices | 100 |
| SEO | 100 |

| Performance metric | Result |
| --- | --- |
| First Contentful Paint | 0.9 s |
| Largest Contentful Paint | 1.6 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 3.0 s |

The speed budget (`speed-budget.json`) requires a performance score of at least 90, a size grid shift of 0 px and size buttons of at least 44 px.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and use a 375 px wide viewport.
