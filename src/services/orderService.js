import { httpClient } from './httpClient'

/**
 * Creates an order on the API, which owns pricing and talks to the
 * payment gateway over gRPC. Returns { order, payment } where
 * payment.clientSecret is handed to Stripe.
 */
export async function createOrder(cartItems) {
  const { data } = await httpClient.post('/orders', {
    items: cartItems.map((item) => ({
      product_id: Number(item.id),
      quantity: Number(item.quantity),
    })),
  })
  return data.data
}
