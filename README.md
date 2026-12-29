# Sweet Crumbs

A responsive React / Vite template for a fictional artisan bakery. The homepage also serves as the interactive prototype.

## Adapting the template

- **Content:** Edit `src/bakery.ts` for the brand, opening hours, navigation, menu categories, products, gallery, and sample reviews. Replace the photography in `public/bakery/` and update its corresponding alt text.
- **Components:** `src/BakeryUI.tsx` provides the wordmark, icons, link buttons, section headings, product cards, and bakery seal. `src/App.tsx` composes these into the homepage and handles navigation, filtering, previews, and the enquiry hand-off.
- **Design tokens:** The CSS custom properties at the top of `src/index.css` define the palette, type families, gutters, and section spacing. Playfair Display is used for editorial type and DM Sans for interface and body copy.
- **Launch details:** Replace the sample address, hours, phone, email, and prices; link the actual social profile; and connect an official WhatsApp number before using this template for a real bakery. The current WhatsApp action opens a shareable draft without a recipient. The map is an illustration, and the reviews are explicitly fictional.

Run `pnpm build` for a production bundle.
