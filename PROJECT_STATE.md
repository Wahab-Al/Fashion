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
- The API reads MySQL settings from the ignored `../Fashion-API/.env` (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`). Local development uses a Docker-managed MySQL instance.

## Populate and run locally

1. From `../Fashion-API`, run `docker compose up -d mysql`; Compose creates the local database and app user using `.env`.
2. Wait until `docker compose ps` reports MySQL `healthy`.
3. Run `npm run seed:products`; the script runs migrations and transactionally seeds all 16 products, and is safe to rerun by slug.
4. Start the API with `npm run dev` (port 5000 by default).
5. Start the storefront with `npm run dev` (Vite tries port 5173 and may select 5174 if 5173 is occupied; local development origins are allowed by API CORS).

The Docker MySQL container is currently healthy and the local database contains all 16 seeded products. `GET /api/products` returns 16 products and the product image route returns HTTP 200. The Express 5/XSS middleware compatibility, Vite development CORS, and canceled Axios request handling were fixed after reproducing the storefront loading error. Frontend production build and API TypeScript checks pass.

## Existing workspace notes

- Earlier search UI/API commits are in local history; this migration is an additional change.
- Pre-existing `package-lock.json` modifications/untracked files were left untouched and are excluded from the migration commits.
