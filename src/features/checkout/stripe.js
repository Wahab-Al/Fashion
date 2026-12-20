import { loadStripe } from '@stripe/stripe-js'
import { env } from '@/config/env'

// Stripe Elements requires a public key; checkout stays disabled when unconfigured.
export const stripePromise = env.stripePublishableKey ? loadStripe(env.stripePublishableKey) : null
