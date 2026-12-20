// Single source of truth for runtime configuration.
// Everything else imports from here - never read import.meta.env ad hoc.
const apiUrl = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:5000/api'

export const env = {
  apiUrl,
  // Product media is hosted by Fashion-API, not by the Vite storefront.
  apiOrigin: new URL(apiUrl, globalThis.location?.origin ?? 'http://localhost').origin,
  stripePublishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY?.trim() || '',
  siteUrl: 'https://fashion-storefront.netlify.app',
}
