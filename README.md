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

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000 and use a 375 px wide viewport.
