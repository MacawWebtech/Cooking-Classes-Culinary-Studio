# Development and hand-off notes

## Shared page rendering
Each HTML page sets `data-page` and `data-root` on `<body>`. `assets/js/main.js` reads the page key, renders the shared header/footer and selects a page template. `data-root` keeps links correct from the root, `pages/`, `pages/student/` and `pages/admin/` folders.

## Main JavaScript modules
- `data.js`: sample classes, chefs, recipes and journal stories.
- `main.js`: navigation, shared UI, theme/RTL, page rendering, filters, gallery and form demonstrations.
- `booking.js`: booking steps, cost calculation, and sample availability calendar.
- `dashboard.js`: student/admin dashboard interaction hooks.

## Before production
1. Replace demo names, pricing, contact details and class data.
2. Add backend endpoints and server-side validation for every form.
3. Add authentication/authorization to every dashboard route.
4. Use a payment provider's hosted or tokenized flow. Never collect raw payment card data in this template.
5. Add a real class capacity ledger and concurrency-safe booking transaction.
6. Confirm image licensing and download approved photography to local assets.
7. Add privacy, terms, cancellation and accessibility statements that match the actual business.
8. Run automated accessibility, browser and responsive tests against production data.
