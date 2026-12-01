# Mise Studio — Cooking Classes & Culinary Studio

A responsive, multi-page HTML template for a premium hands-on cooking school. The visual direction blends **Modern Editorial UI**, **Organic Luxury** and a restrained **Claymorphism** system: generous photography, asymmetrical editorial compositions, expressive serif headlines, soft raised surfaces, inset controls and practical class discovery.

## Quick start

1. Unzip the project.
2. Open the project folder in VS Code.
3. Run `index.html` with a local server (for example, the VS Code Live Server extension). A local server is recommended because the template loads shared CSS, JavaScript and remote photography.
4. Use the **Home** dropdown in the main navigation to switch between **Home 1** and **Home 2**. Student and Admin previews are linked in the footer.

The site uses HTML5, CSS3, JavaScript ES6 and Bootstrap 5's CDN stylesheet/runtime. The layouts and component styling are custom-built.

## Brand system

- Deep Plum: `#493047`
- Butter Yellow: `#F2D98D`
- Dusty Rose: `#D99A9A`
- Editorial heading font: Fraunces
- Body and interface font: Manrope
- Paragraph base size: 16px
- Horizontal page gutter: 30px at all breakpoints

Change the base tokens in `assets/css/style.css` under `:root` to update the system. Shared clay surface, shadow, inset and radius tokens live in `assets/css/claymorphism.css`. Every HTML page loads this shared layer last. The dark theme and RTL stylesheet use the same three brand colors.

## Page architecture

- `index.html` — Home 1 “The Counter”: bento-tile hero, cuisine picker, class timeline, swipeable class rail, chef spotlight, testimonials, private-group CTA and FAQ
- `pages/index-2.html` — Home 2 “The Curriculum”: arch-photo hero, four-term learning path, skill-level tabs, recipe-of-the-month, gift band, journal list and studio visit panel
- `pages/classes.html` — class directory with search and cuisine / skill / chef filters
- `pages/class-details.html` — class information and booking summary
- `pages/weekend-workshops.html` — special weekend sessions
- `pages/booking.html` — four-screen booking demonstration (selection, guest details, review, confirmation)
- `pages/availability.html` — month calendar with sample session dates
- `pages/student/` — learning-focused student dashboard pages for profile, bookings, past/upcoming sessions, recipes, favorites, payments, invoices, messages, notifications and settings
- `pages/admin/` — separate studio operations pages for analytics, classes/categories, availability, bookings, students, chefs, recipes, gallery, payments/invoices, messages, reviews, reports and notifications
- `pages/blog.html`, `pages/about.html` (includes the Our chefs and Recipe notebook sections), `pages/weekend-workshops.html` (includes the Studio gallery section), `pages/pricing.html`, `pages/contact.html` and supporting pages

All individual pages use shared rendering in `assets/js/main.js`. Each URL is a separate HTML document with a page key, which keeps internal navigation simple while avoiding duplicated layout code.

## Frontend demonstrations and integration points

The following are intentionally frontend-only demonstrations:

- Class inventory, seat counts and availability calendar
- Booking confirmation and reference number
- Student and Admin Dashboard records
- Admin create/edit controls and sample analytics
- Login, registration and password reset feedback
- Contact and newsletter forms
- Payment, invoice and notification placeholders

No live booking is written to a server, no seat is truly reserved, no email is sent and no payment is charged. Connect authenticated APIs and server-side validation before using the template for real customers.

Suggested service integration points:

- Booking and seat inventory: replace `MISE_DATA.classes` in `assets/js/data.js` with API data and submit reservations to your backend.
- Authentication: connect `pages/login.html`, `pages/register.html`, and the password pages to a secure identity provider.
- Payments: connect the review step to Stripe, PayPal or a regionally appropriate payment provider.
- Email/newsletter: connect the newsletter and contact form handlers to your form or email service.
- Maps: replace the contact-page placeholder with your approved map embed.

## Theme and RTL

Theme preference is stored in `localStorage` under `mise-theme`; direction preference is stored under `mise-dir`. The page loads the system color preference when no saved choice exists. RTL is a live layout preview using CSS logical direction support and `assets/css/rtl.css`.

## Photography and credits

The demo uses remote image URLs from Unsplash's image CDN. Replace with properly licensed local photography before marketplace redistribution or production use. All image elements include descriptive alt text where meaningful.

## Files

```text
assets/css/       shared, responsive, theme, RTL, dashboard and claymorphism styles
assets/js/        sample data, page rendering, booking and dashboard interactions
pages/            public, student and admin pages
documentation/     setup and integration notes
```

## Browser support

Designed for current evergreen browsers. A live server and internet connection are required for Google Fonts, Bootstrap CDN and remote demonstration photography.

## Version

1.2.0 — November 30, 2026

- Home 1 and Home 2 completely redesigned with different layouts and different content. Both are rendered from `home` and `home2` in `assets/js/main.js` and styled by the new `assets/css/homepages.css` (classes prefixed `hx-`, `hx1-`, `hx2-`).
- Removed `home-alignment.css` and `home2-alignment.css`, which only styled the previous homepage designs.
- Added small interactions: class rail arrows (Home 1) and skill-level tabs (Home 2).

1.1.0 — November 30, 2026

- Added a site-wide claymorphism design layer for all 56 HTML pages.
- Updated navigation, buttons, cards, forms, booking tools, calendars, dashboards and image frames with soft raised/inset surfaces.
- Preserved the three-color brand palette, two font families, 16px paragraph sizing and 30px page gutters.
- Added `documentation/CLAYMORPHISM-DESIGN.md` with design tokens and usage notes.
