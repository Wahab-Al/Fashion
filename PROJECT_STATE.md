# Fashion Project State

**Last updated:** 2026-12-18
**Scope:** storefront repository `Fashion` and sibling API repository `Fashion-API`.

## Project boundaries

- `Fashion` is the React 19/Vite storefront.
- `Fashion-API` is the Express/TypeScript API backed by MySQL and is the source of product and category records.
- `Fashion-server` is the Stripe/payment gateway; this product-catalog migration does not change it.

## Catalog migration status

- The 16 demo products formerly declared in `src/components/ui/carouselCards/CarouselCards.jsx` are now represented by API seed data in `../Fashion-API/src/data/seedProducts.ts`.
- `../Fashion-API/src/scripts/seedProducts.ts` inserts or updates products by slug and ensures the Clothing, Footwear, and Accessories categories exist.
- The API model fields are populated from the old catalog: `title → name`, `oldPrice → old_price`, `main → img_url`, and the three gallery images are JSON-encoded in `sub_img_url`.
- Demo inventory is set to **10 units per product**. These are placeholders and must be replaced with verified inventory before production use.
- Product photos are stored in `Fashion-API/public/products/` and served by the API at `/products/<filename>`; the database stores stable paths such as `/products/style1.jpg`.
- Home carousel, trending cards, navbar suggestions, search results, and product detail pages now consume API-backed products. Cart contents remain in local storage.

## API and storefront requirements

- Search uses `GET /api/products?search=<query>`; the API matches product name, description, or slug and returns `{ data: [...] }`.
- Product detail uses `GET /api/products/slug/:slug`.
- The storefront defaults to `http://localhost:5000/api`. Set `VITE_API_URL` to override it.
- The API reads MySQL settings from the ignored `../Fashion-API/.env` (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`). Its contents were not inspected or committed.

## Populate and run locally

1. Start MySQL and configure `../Fashion-API/.env`.
2. From `../Fashion-API`, run `npm run seed:products`; the script runs the schema migrations and then seeds the catalog transactionally. It is safe to rerun by product slug.
3. Start the API with `npm run dev` (port 5000 by default).
4. Start the storefront with `npm run dev` (Vite port 5173, allowed by the API's current CORS configuration).

The product photos and seed definitions are in `Fashion-API`; database rows are only created when the seed script is run. The seed was **not run** because the ignored API `.env` currently contains the placeholder database name `YOUR_DATABASE_NAME`. Frontend production build and API TypeScript checks passed; this does not replace an end-to-end check against a configured database.

## Existing workspace notes

- Earlier search UI/API commits are in local history; this migration is an additional change.
- Pre-existing `package-lock.json` modifications/untracked files were left untouched and are excluded from the migration commits.
