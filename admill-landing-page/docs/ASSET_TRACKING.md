# Asset Tracking — Feature Documentation

**Date**: December 2026
**Project**: Admill Landing Page
**Update Type**: New Solution Page

---

## 🎯 Objective

Add **Asset Tracking** as a first-class engineering solution on the site, positioned
around enterprise and warehouse tracking — **UHF RFID antennas and readers, handheld
UHF stocktaking, and LoRa IoT asset tracking** — for warehouses, government
departments, tobacco/agricultural operations and similar asset-heavy environments.

GPS **vehicle tracking is deliberately demoted** to a supporting capability mentioned in
the body copy, not a headline service.

---

## 🗺️ Route

| Route | Purpose |
| --- | --- |
| `/solutions/asset-tracking` | Dedicated solution landing page |

The page is statically generated at build time (`○` in the Next.js route table) and
included in `sitemap.xml`.

---

## 📄 Page Structure

`app/solutions/asset-tracking/page.tsx`

1. **Hero** — dark background with `Media` placeholder (`asset-tracking.jpg`), headline
   "Track every asset, from the warehouse floor to the field.", UHF RFID / LoRa IoT
   intro copy and a "Discuss an Asset Tracking Project" CTA to `/#contact`.
2. **Asset tracking capabilities** — 6 service cards:
   - UHF RFID antenna and reader systems
   - Warehouse and store inventory visibility
   - Handheld UHF stocktaking and audits
   - LoRa IoT asset and sensor tracking
   - Government asset registers and custody
   - Yard, depot and field asset tracking
3. **Operating context** — "Visibility from goods-in to dispatch." with a "Typical
   environments" panel:
   - Warehouses & distribution
   - Government departments
   - Tobacco & agriculture
   - Retail & stores
   - Manufacturing & plant
   - Healthcare & institutions

   Copy explicitly frames vehicle tracking as an optional supporting capability.
4. **CTA panel** — "Need visibility across stores, sites and assets?" with a
   "Request Engineering Consultation" button to `/#contact`.

The layout follows the existing `lora-telemetry-networks` / `electronic-security`
solution-page pattern for visual consistency.

---

## 🔗 Site Integration Points

The solution is wired into every place solutions are listed:

| File | Change |
| --- | --- |
| `app/solutions/page.tsx` | Added "Asset Tracking" card to the solutions grid |
| `components/site-navbar.js` | Added entry to the Solutions dropdown (desktop + mobile) |
| `app/page.js` | Homepage capability card, `solutionIcons` mapping, contact-form "Project type" option |
| `app/sitemap.ts` | Added `asset-tracking` slug |
| `app/layout.tsx` | Added to the Service `OfferCatalog` structured data |
| `components/related-solutions.tsx` | Added label mapping for cross-links from industry pages |
| `public/icons/asset-tracking.svg` | Service icon — RFID tag (navy/gold, 24×24, 1.6px stroke) |
| `docs/image-asset-brief.md` | Documented the pending `asset-tracking.jpg` hero image |

---

## 🔍 SEO

- **Title**: `Asset Tracking & RFID Systems in Zimbabwe`
- **Description**: UHF RFID, LoRa IoT and handheld asset-tracking systems for
  warehouses, government departments, tobacco and agricultural operations in Zimbabwe.
- **Canonical**: `/solutions/asset-tracking`
- **Structured data**: listed in `app/layout.tsx` → `schema-services` OfferCatalog.

---

## 🖼️ Image

The hero currently renders the branded blueprint placeholder via
`components/media-frame` using `hint="asset-tracking.jpg"`. To use a real photo:

1. Generate the image per `docs/image-asset-brief.md` (section 7b).
2. Save it as `admill-landing-page/public/asset-tracking.jpg`.
3. Pass it to the page's `<Media src="/asset-tracking.jpg" … />` in
   `app/solutions/asset-tracking/page.tsx`.

---

## ✏️ Customising Content

- **Services**: edit the `services` array at the top of
  `app/solutions/asset-tracking/page.tsx`.
- **Target environments**: edit the `environments` array.
- **Headline / copy**: edit the JSX text in the hero and body `<section>`s.
- **Homepage card**: edit the `Asset Tracking` entry in the `solutions` array in
  `app/page.js`.
- **Nav description**: edit the entry in `solutionLinks` in `components/site-navbar.js`.

---

## ✅ Verification

```bash
npm run lint    # passes
npm run build   # passes; /solutions/asset-tracking is statically generated
```

---

## 📋 Follow-ups (optional)

- [ ] Drop in a real `asset-tracking.jpg` hero image (warehouse/RFID scene).
- [ ] Add asset tracking to relevant industry pages via `<RelatedSolutions>`
      (manufacturing, commercial, mining, education).
- [ ] Create a case study once a warehouse RFID or government asset-register project
      is available.
- [ ] Consider a separate page only if GPS vehicle tracking later warrants its own
      product line.

---

**Status**: ✅ Live in source, committed to `main`
