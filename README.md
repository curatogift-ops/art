# Painting Store

Premium gallery-style painting e-commerce built with Next.js App Router, TypeScript, and Tailwind CSS.

## Design

- **Type:** Cormorant Garamond + DM Sans
- **Palette:** deep black, warm off-white wall, warm stone, aged brass accent
- **Layout:** editorial / physical gallery — asymmetric grids, framed artworks, plate captions
- **Content:** placeholder copy and image slots ready for your brand assets

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint

## Architecture

- `src/app` — App Router pages
- `src/components/ui` — primitives
- `src/components/sections` — page sections
- `src/components/features` — shopping features
- `src/components/layouts` — shell / nav
- `src/lib/api` — mock API (swap for real backend)
- `src/lib/data` — placeholder catalogue
- `src/styles/tokens.css` — design tokens

## Notes

- Cart, wishlist, and auth persist in `localStorage` (mock)
- Discount code for testing: `GALLERY`
- Payment failure test: use email `fail@example.com` with card payment at checkout
- Replace `[Brand Logo]` and all `[Placeholder]` strings with real content when ready
