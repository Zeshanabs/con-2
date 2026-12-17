# OPTION 02: IVORY MARKETPLACE (Light property portal, real estate first)

Build a bright, modern, animated property-portal-style website for KHARAL'S VENTURES (SMC-PRIVATE) LIMITED, an Islamabad company that does real estate (buy, sell, rent, plots, new projects), construction (building homes for clients) and government contracting. This design direction is called "Ivory Marketplace". It should feel clean, friendly and trustworthy, similar to Pakistan's leading property portals but with a premium, branded look. The main goal is to capture as many buyer and seller leads as possible.

## TECH STACK
- Next.js 14 (App Router) + Tailwind CSS + Framer Motion (UI animation) + GSAP ScrollTrigger (scroll effects)
- Leaflet or Mapbox for the map view. Listings come from a JSON file or a simple CMS (Sanity / Strapi) so staff can add properties themselves.
- Mobile-first, fast, SEO-friendly (server-rendered listing pages)

## BRAND (do not change)
- Warm ivory #F6F1E7 (dominant background), white #FFFFFF (cards and header), deep navy #082B36 (text, primary buttons), bronze #AA784E (accent and search button)
- Headings: Libre Baskerville (italic bronze used for emphasis words). Body/UI: Montserrat or Poppins.
- Rounded corners (10–14px), soft shadows (0 24px 60px rgba(8,43,54,.12)), pill-shaped chips.
- Use the uploaded logo exactly (KV monogram plus "KHARAL'S / VENTURES" in navy) and never recolour it.

## CONTACT DETAILS
- Phone / WhatsApp: 0334-2222661 · Email: info@kharalsventures.com
- J Block, Gulberg Residencia, Islamabad | Main GT Road near Fresco Sweet, DHA-2, Islamabad
- SECP CUIN 0369729 | NTN K740698

## HOMEPAGE
1. White sticky header with a bottom border. Logo on the left. Nav: Buy, Rent, Sell With Us, New Projects, Construction, Tenders, About. The active item has a bronze underline. On the right, a navy button "+ List Your Property".
2. HERO (2 columns):
   - LEFT: a small pill "ISLAMABAD · RAWALPINDI"; H1 "Find, Build & Invest in Property You Can Trust" ("You Can Trust" in bronze italic); lead text "Verified homes, plots and commercial spaces — plus in-house construction for buyers who want to build."
   - SEARCH CARD (white, rounded, large shadow) with tabs: Buy | Rent | Plots | New Projects | Build My Home. The active tab is a navy pill. Fields: Location, Type, Budget, plus a bronze "Search" button. The "Build My Home" tab switches the fields to: plot size, number of floors, finish level, and "Get Estimate".
   - Popular location chips under the card: DHA Phase 2, Gulberg Residencia, Bahria Enclave, B-17 Multi Gardens, Park View City.
   - Three trust stats: "500+ Verified listings*", "24h Response on WhatsApp", "100% Documented deals". (* = placeholder to replace)
   - RIGHT: an image collage. A tall arch-shaped photo (border-radius 220px 220px 16px 16px) of a modern house, a smaller overlapping photo of a tower with an ivory border, and a floating white badge card "✓ Verified by Kharal's — Title & NOC checked".
3. "Browse by type" cards: Houses, Plots, Apartments, Commercial, Farmhouses. Each shows a listing count.
4. Featured listings grid with tabs (For Sale / For Rent / New Projects). The cards show image, PKR price (bold), title, area, beds/baths/sq ft, a "Verified" badge and a heart (save) icon.
5. "Why buy through Kharal's": 4 icon cards: Verified Titles, Transparent Pricing, In-house Construction, After-sale Support.
6. "Build on your plot" banner: navy background, with a mini construction cost calculator (covered area × rate per sq ft by finish level, giving an estimate in PKR).
7. New Projects carousel (developments with payment plans: down payment %, monthly instalments).
8. Area guides: Islamabad sectors and societies, each with a photo.
9. Sell / List your property CTA with a simple form (owner name, phone, location, type, price).
10. Testimonials, a Tenders & Govt. Projects mini-section (link to the full page), the blog, and the footer.
- A floating WhatsApp button on every page: https://wa.me/923342222661

## LISTINGS PAGE (very important)
- 3 columns: a LEFT filter sidebar (Purpose Buy/Rent checkboxes, Property type, a dual-handle price slider in PKR Lac/Crore, Area 5 Marla / 10 Marla / 1 Kanal+, Beds, Society), a CENTRE results grid with a "124 Properties in Islamabad" heading and a Sort dropdown, and a RIGHT sticky map with navy price pins (the active pin is bronze).
- Hovering a card highlights its pin on the map and the reverse. Results animate with a FLIP reshuffle when filters change.
- Property detail page: a photo gallery plus lightbox, price, key facts, description, amenities, a location map, a mortgage/instalment calculator, an agent card with Call / WhatsApp / Email buttons, a "Schedule a visit" date picker, and similar properties.

## OTHER PAGES
- Sell With Us, New Projects, Construction (services, process, cost calculator, portfolio), Tenders & Govt. Projects (table with status pills), About, Contact.
- Optional: a simple admin (or CMS) to add, edit and remove listings, mark them sold, and upload photos.

## ANIMATIONS
- The hero collage parallaxes slightly with the mouse. The arch image reveals from the bottom.
- The search tabs slide a navy pill indicator between them. The chips fade up in a stagger.
- Stats count up. Cards lift on hover and their images zoom 1.05.
- Map pins drop in with a bounce. Filter changes animate the grid (layout animation).
- Skeleton loaders while listings load.

## MOBILE
- A sticky bottom bar on listing pages with "Filters", "Map" and "WhatsApp". The search card goes full width. The map opens as a full-screen toggle.

## QUALITY
- SEO URLs (/properties/islamabad/dha-phase-2/10-marla-house-...), schema.org RealEstateListing, Open Graph images, accessibility (labels, focus states), analytics events on search, WhatsApp clicks and form submits.
