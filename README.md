# Dorahs Salon & Spa

A responsive React/Vite website for Dorahs Salon & Spa, a hair, beauty, nail studio and spa in Nakuru, Kenya. It includes the home, about, services, gallery, reviews and contact pages, along with an accessible WhatsApp appointment request flow.

**Tagline:** Where Beauty Meets Artists.

## Run locally

```bash
npm install
npm run dev
```

Vite serves the site on port 5173. Build a static deployment with:

```bash
VITE_SITE_URL=https://your-verified-domain.example npm run build
```

Set `VITE_SITE_URL` to the final HTTPS origin before publishing. The build script uses it to create canonical URLs and a sitemap with absolute URLs. Without it, the sitemap contains no indexable pages and canonical tags are omitted. Do not replace the placeholder with an unverified domain. The final website domain was not supplied.

## Business details

- **Name:** Dorahs Salon & Spa
- **Location:** Shoppers Paradise, 4th Floor, Kenyatta Avenue, Nakuru, Kenya
- **Phone / WhatsApp:** +254 742 664750
- **Category:** Hair salon, beauty salon, nail studio and spa

All telephone links use `tel:+254742664750`; all WhatsApp links use `https://wa.me/254742664750`. The request form opens a review step and only opens WhatsApp after the visitor chooses to continue; it does not confirm appointments or save form data.

The Directions links use a Google Maps **search** for the verified address. Replace them with a confirmed Google Maps place link once the business pin is verified. No GPS coordinates are invented.

## Content to confirm before launch

The service catalogue, prices and opening hours are provisional and must be confirmed by the owner before publishing. Prices are not listed — the site shows “Contact us for pricing.” The opening hours are directory-reported and clearly marked provisional. The Google rating (4.6 / 34 reviews) is stored in `src/data.js` behind a `verified` flag and is **not** displayed until it is verified against the live Google Business Profile.

Confirm the exact address/floor, preferred public contact number, final domain, salon-owned photography, and any approved customer feedback before launch.

## Images

All photographs are licensed stock images used as editorial references. The gallery and captions state they are stock and not Dorahs Salon & Spa client work. Replace them with genuine salon photographs only after the business has supplied and approved publication. Keep image alt text descriptive and update `IMAGE_SOURCES.md` when assets change.

The image files are in `public/images/`:

- `dorahs-hero.jpg`
- `dorahs-boho-braids.jpg`
- `dorahs-hair-care.jpg`
- `dorahs-nail-art.jpg`
- `dorahs-french-tips.jpg`
- `dorahs-manicure.jpg`
- `dorahs-makeup.jpg`
- `dorahs-soft-glam.jpg`
- `dorahs-facials.jpg`
- `dorahs-spa-treatments.jpg`
- `dorahs-waxing.jpg`
- `dorahs-salon-interior.webp` (stock — replace with a real salon interior)
