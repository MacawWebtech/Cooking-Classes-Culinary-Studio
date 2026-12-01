# Mise Studio — Claymorphism Design System

The site now uses a restrained claymorphism layer across all public, student, and admin pages. It is intentionally combined with the existing editorial/organic-luxury direction so the interface feels tactile without becoming toy-like or overly rounded.

## Brand system

- Deep Plum: `#493047`
- Butter Yellow: `#F2D98D`
- Dusty Rose: `#D99A9A`
- Editorial heading font: Fraunces
- Interface/body font: Manrope
- Paragraph text: 16px
- Horizontal page gutter: 30px at desktop, tablet, and mobile sizes

## Shared stylesheet

`assets/css/claymorphism.css` is loaded last on every HTML page. It contains the shared raised-surface, inset-control, form, navigation, card, dashboard, and responsive layout refinements. Keep new global claymorphism changes in this file rather than duplicating declarations page by page.

## Visual rules

- Raised clay surfaces use soft plum shadows and subtle butter highlights.
- Inputs and selected controls use inset shadows to feel pressed into the surface.
- Large editorial images retain their visual impact and use rounded frames rather than being reduced to small tiles.
- Cards use consistent corner radii and image aspect ratios.
- Dark mode uses the same three brand pigments with reduced shadow contrast.
- Reduced-motion preferences are respected.

## Homepages

Home 1 ("The Counter") and Home 2 ("The Curriculum") are styled in `assets/css/homepages.css`, loaded after the shared clay layer. They reuse the clay tokens for shadows and radii and the same three-colour palette. Colour blocks use the `.tone-plum`, `.tone-butter` and `.tone-rose` classes, which set heading and paragraph colours explicitly so dark mode stays readable.

## Customization

Adjust the shared clay tokens near the top of `assets/css/claymorphism.css`:

- `--clay-surface`
- `--clay-surface-strong`
- `--clay-shadow`
- `--clay-shadow-small`
- `--clay-inset`
- `--clay-radius`
- `--clay-radius-large`

Do not add brand colors or font families outside the approved system.
