# Fashion Storefront

React 19 + Vite storefront for the Fashion-API. Behaviour, routes, API
contract and visuals are unchanged from the original spaghetti version -
only the structure was rebuilt.

> Scope note: this repo is the **frontend only**. `Fashion-API` and
> `Fashion-Payment-Gateway` were already layered (controllers/services/
> routes, gRPC) and are untouched.

## Run

```bash
npm install
cp .env.example .env   # VITE_API_URL, optional VITE_STRIPE_PUBLISHABLE_KEY
npm run dev
npm run build
npm run lint
```

## Architecture

Layered, dependency direction top -> bottom (UI depends on features,
features depend on services/domain, nothing depends back up):

```
src/
  main.jsx            entry: CSS/fonts + router + providers only
  app/                App shell, route table, provider composition, ScrollToTop
  config/env.js       the ONE place import.meta.env is read
  styles/global.css   design tokens (--brand) + .btn-brand/.text-brand helpers
  services/           httpClient (the one Axios instance), product/auth/order APIs
  domain/product.js   API record -> view-model mapping (toProduct, productMatches)
  lib/                notify (single SweetAlert2 wrapper), format, storage
  hooks/useAsyncData  AbortController fetch boilerplate, once
  data/siteContent.jsx  ALL static marketing copy/images as data arrays
  features/
    auth/             AuthProvider + useAuth (session via HttpOnly cookie)
    cart/             CartProvider + useCart + pure cart ops (domain/cart.js)
    products/         ProductsProvider (catalog fetched once for header search)
    checkout/         Stripe loader + CheckoutForm
    home/             home sections: Hero, Categories, Trending, Carousel, ...
  components/
    layout/           AppHeader (+ SearchBox), Footer
    ui/               Logo, Seo, PageHeader, ProductCard, RatingStars, AsyncState
  pages/              one folder per route, page assembles features + data
  assets/img/         canonical names, only images the UI renders
```

Alias: `@` -> `src/` (see `vite.config.js`).

## What was wrong before, and what replaced it

| Duplication / smell | Now |
|---|---|
| Cart read/written to localStorage + `cartUpdated` window event in NavBar, QuickView, Item, Cart (4 copies) | `features/cart` - one context, pure ops in `domain/cart.js`, stored items are minimal snapshots |
| `Swal.fire` hand-configured 6+ times | `lib/notify.js` - `notifyAddedToCart`, `notifyDone`, `notifyError` |
| `DiscountBannerHelper` duplicated its layout left/right, dead button, ignored `linkto`; two wrapper components | one data-driven `DiscountBanner` (`data/siteContent.discountBanners`) with a real `<Link>` |
| Login/Register: two copies of form logic + ~95% identical CSS | one `AuthForm mode=…` + one `auth.css` |
| Three product cards (trending/carousel/search) + repeated fetch/AbortController boilerplate | `ProductCard` (`standard`/`gallery`/`search`) + `useAsyncData` hook |
| Repeated JSX blocks (categories, testimonials, team, features, offers, gradients) | mapped from `data/siteContent.jsx` arrays |
| Helmet block + `NavbarBackground` pasted on every page | `Seo` + `PageHeader` components |
| `import.meta.env`, prices (`€`/`$`/bare), inline `#ff7b00` styles scattered | `config/env.js`, `lib/format.js`, `--brand`/`btn-brand` in `global.css` |
| Case-broken CSS image paths (`auth_img/loginbackgroundImg.jpg` vs `Auth_img/loginbackgroundimg.jpg`) that fail on Linux/Netlify | canonical lowercase asset names, correct relative URLs |
| `most-bought/` images byte-identical to `products/`; ~30 unused images (payments, transporters, kids…) | deduped to `assets/img/products/`; unused assets dropped |
| `react-router` **and** `react-router-dom`, unused `react-bootstrap`/`font-awesome`/`@popperjs/core`; eslint config fully commented out | single router dep, unused deps removed, real eslint config |

## Behaviour preserved / fixed along the way

- Same routes: `/`, `/about`, `/cart`, `/contact`, `/item/:slug`, `/search`, `/login`, `/register`, `/logout`, `*`.
- Same API endpoints/payloads (`/products`, `/products/slug/:slug`, `/auth/*`, `/users/me`, `/orders`) and cookie auth.
- Fixed: discount/premium "Shop Now" buttons were dead; search results showed `$` while everything else used `€`; `/logout` cleared a localStorage key nothing read (now runs the real logout flow); newsletter/contact forms now confirm submission instead of silently doing nothing (there is still no backend endpoint for them).
