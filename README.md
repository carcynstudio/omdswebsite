# Oh! My Desserts & Snacks

Astro + Tailwind site for Oh! My Desserts & Snacks — live dessert & snack experiences for
weddings, celebrations and corporate events in Cancún & the Riviera Maya.

## Status

Homepage-only first pass, built from `OhMy_Website_Blueprint.pdf` and
`OhMy_Desserts_Snacks_Full_Brand_Guidelines.pdf`. Not yet built: `/desserts`, `/snacks`,
`/weddings`, `/events`, `/booths`, `/gallery`, `/about`, `/faq`, `/contact`, and `/es/*`.

- All photography is placeholder stock (Unsplash) — swap for real Oh! My photography as it
  becomes available. Image references live in `src/lib/images.ts`.
- The quote form (`src/components/QuoteCTA.astro`) validates and shows a confirmation state
  but does not submit anywhere yet — wire it to the studio's CRM endpoint when ready.
- Primary nav currently points at in-page homepage anchors since only the homepage exists.
  Update to real routes as those pages are built.
- Testimonials in `src/components/TestimonialSlider.astro` are placeholders — replace with
  real, verified guest reviews per brand guidelines ("real reviews only").

## Commands

| Command             | Action                                      |
| :------------------- | :------------------------------------------- |
| `npm install`         | Install dependencies                        |
| `npm run dev`         | Start local dev server at `localhost:4321`  |
| `npm run build`       | Build production site to `./dist/`          |
| `npm run preview`     | Preview the production build locally        |
| `npx astro check`     | Type-check the project                      |
