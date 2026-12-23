# Bahar Al Zafran

Website for a spice grinding shop and supermarket in Dubai. English at `/`, Arabic at `/ar`.

## Run it

```sh
npm install
npm run dev      # local preview at http://localhost:8080 (/ar for Arabic)
npm run build    # production build in dist/, with both languages prerendered
```

## Change things

| What | Where |
| --- | --- |
| All text (English and Arabic), phone numbers, hours, links | `src/content.ts` |
| Spices and sizes offered in the order builder | `pantry` in `src/content.ts` |
| Colours and layout | `src/index.css` |
| Page sections | `src/sections/` |

## Deploy

Vercel builds from `vercel.json`. Canonical links, language alternates and the sitemap use
Vercel's production domain automatically; set `SITE_URL` to override it.
