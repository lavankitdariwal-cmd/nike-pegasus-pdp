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
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

| Performance metric | Result |
| --- | --- |
| First Contentful Paint | 0.9 s |
| Largest Contentful Paint | 1.6 s |
| Total Blocking Time | 0 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.3 s |

The speed budget (`speed-budget.json`) requires a performance score of at least 90, a size grid shift of 0 px and size buttons of at least 44 px.

## Automatic speed budget check

A GitHub Action (`.github/workflows/speed-budget.yml`) runs on every push and pull request. It builds the page and runs `scripts/check-speed-budget.mjs`, which reads `speed-budget.json` and fails the build when:

- the Lighthouse performance score (mobile, Slow 4G, 4x CPU, 375 x 812 at 3x) is under 90,
- the size grid moves at all while the page loads,
- any size button is smaller than 44 px, or
- a watched `data-testid` element is missing.

Run it locally with `npm run check:budget` (needs Chrome and the app running on port 3000).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and use a 375 px wide viewport.
