# STET — next website (concept)

A completely new website for STET, the brand architecture and diagnostics
practice in Ibadan, Nigeria, founded by Efe Olakpe.

This repository is a **concept / next site**. It is not stet.ng and it does
not replace the live site. Nothing here touches the live repository.

## What it is

A static site with no build step:

- `index.html` — all content, semantic HTML, SEO/Open Graph meta, schema
- `styles.css` — the full visual system
- `script.js` — scroll reveal and the Signal/Strength self-check (vanilla JS)
- `assets/favicon.svg` — S over a rule, on black
- `.github/workflows/pages.yml` — GitHub Pages deployment

## Design

Restraint governs; typography is the design. Cormorant Garamond carries
meaning, Jost uppercase carries labels and metadata only. Black `#0A0A0A`,
white, mid grey `#6B6B6B`, rule grey `#E8E8E8`. Left-aligned, hairline rules,
numbered sections, marginalia, one deliberate black section (Founder).
No gradients, no accent colours, no stock photography, no decoration.
Italics only where the register changes.

Sections: hero thesis with a Signal–gap–Strength diagram, Diagnosis,
Signal and Strength framework, Method (Discovery, Strategy, Systems
Mapping, Identity Creation, Implementation), an interactive self-check,
the offer ladder, fit, founder, FAQ, contact.

## Editing

Edit the three files at the root and push to `main`. Prices, dates and the
booking link live in the Offers section of `index.html` and in the hero and
contact calls to action. The booking link is
https://cal.com/stet-brand-audit/year-end-brand-check

## Deployment

Pushing to `main` runs the Pages workflow: `actions/configure-pages`
(with `enablement: true`, which turns Pages on for the repository),
`actions/upload-pages-artifact`, then `actions/deploy-pages`.

Published at: https://stetstudios-commits.github.io/stet-website-next/

If Pages is ever disabled, re-enable it in repository
Settings → Pages → Build and deployment → Source: GitHub Actions,
then re-run the workflow.

## Notes

- No clients, testimonials or metrics are claimed anywhere on the page.
- The self-check gives a qualitative reading, not a score.
- Fonts load from Google Fonts. Everything else is self-contained.
