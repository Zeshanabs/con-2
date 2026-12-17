# Kharal's Ventures — "Ivory Marketplace" (Option 02)

A light, property-portal-style website for KHARAL'S VENTURES (SMC-PRIVATE) LIMITED.
Next.js 14 (App Router) · TypeScript · Tailwind CSS v3 · Framer Motion · GSAP ScrollTrigger · Leaflet / react-leaflet (OpenStreetMap).

## Run it

```bash
npm install
npm run dev      # http://localhost:5172
npm run build    # production build
npm start        # serve the build on port 5172
```

## Where things live

| What | Where |
| --- | --- |
| Listings (sample, ~18 around Islamabad) | `data/listings.json` |
| Societies / area guides (coords, photos, blurbs) | `data/societies.json` |
| New projects + payment plans | `data/projects.json` |
| Tenders & govt. projects | `data/tenders.json` |
| Testimonials | `data/testimonials.json` |
| Blog posts | `data/blog.json` |
| Construction rates, plot sizes, services, process, portfolio | `data/construction.json` |
| Company / contact info, hero stats, hero images, popular locations | `data/site.json` |
| Brand colours, radii, shadows | `tailwind.config.ts` (`ivory`, `navy`, `bronze`) |
| Fonts (Libre Baskerville + Montserrat) | `app/layout.tsx` |
| Navigation labels | `components/Header.tsx` (`NAV`) |
| Homepage section copy | `app/page.tsx`, `components/home/*` |
| WhatsApp number used by every form/button | `data/site.json` → `whatsapp` |
| Analytics stub (`track()` → console + `window.dataLayer`) | `lib/analytics.ts` |

**All sample/placeholder content is marked** — each JSON file has a `_note`, and figures / names that must be confirmed carry an asterisk (`*`). Replace before launch.

## Swapping the logo

The logo files in `public/logo/` are placeholders copied from `_brand/logo/`. Drop the official files in with the **same filenames**:

- `logo-navy.svg` — full logo on light backgrounds (header)
- `logo-light.svg` — full logo on navy backgrounds (footer)
- `kv-monogram-navy.svg` / `kv-monogram.svg` — square marks (favicon uses the navy one)

The logo is rendered at a fixed height with `width: auto`, so it is never stretched.

## Swapping images

Photos are Unsplash URLs stored in the JSON files (`images`, `image`, `heroImages`, `photo` fields). Replace any URL with your own. If you host photos on another domain, add it to `images.remotePatterns` in `next.config.mjs`.

## Pages / routes

- `/` — homepage (hero + search card with Build My Home estimator, browse by type, featured tabs, why us, construction cost banner, new projects carousel, area guides, list-your-property form, testimonials, tenders mini-section, blog)
- `/properties` — all listings (filters sidebar, FLIP grid, sticky Leaflet map with hover-linked pins, mobile sticky bar). Accepts `?purpose=buy|rent&type=house,plot&society=dha-phase-2&min=&max=&beds=&area=5|10|kanal&sort=`
- `/buy`, `/rent` — the same explorer preset to sale / rent
- `/properties/islamabad/<society>` — society landing page + area guide header
- `/properties/islamabad/<society>/<listing-slug>` — property detail (gallery + lightbox, key facts, amenities, map, mortgage / instalment calculator, agent card, schedule-a-visit, similar properties, RealEstateListing JSON-LD)
- `/sell`, `/new-projects`, `/construction` (services, process, calculator, portfolio), `/tenders`, `/about`, `/contact`, `/blog`, `/blog/<slug>`
- `/admin` — simple client-side listings manager (see below)
- `/sitemap.xml`, `/robots.txt`

## Forms

There is no backend. Every form opens WhatsApp (`https://wa.me/923342222661?text=…`) with the answers pre-filled, fires a `form_submit` analytics event and shows a success state.

## Admin (optional)

`/admin` is a **browser-only** editor: add / edit / remove listings, mark them sold or featured, paste photo URLs or upload photos. Changes are kept in `localStorage`. To publish, click **Export JSON**, replace `data/listings.json` with the downloaded file and rebuild/redeploy. It has no login and is `noindex` — protect or remove it before deploying publicly, or move listings to a CMS (Sanity / Strapi) for multi-user editing.

## Accessibility & motion

Labelled form fields, visible focus rings, skip link, keyboard-operable gallery/lightbox and drawers. Animations (Framer Motion + GSAP) are disabled or reduced when the OS "reduce motion" setting is on.
