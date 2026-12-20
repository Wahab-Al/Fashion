/**
 * Pure cart operations. This logic used to be re-implemented inline in
 * four places (NavBar badge, QuickView, Item page, Cart page), each with
 * its own localStorage read/write and a `cartUpdated` window event.
 * Now there is exactly one implementation, and it is unit-testable.
 */

/** Only the fields the cart/checkout actually need - not the whole API record. */
export function toCartItem(product, quantity = 1) {
  return {
    id: product.id,
    slug: product.slug,
    title: product.title,
    price: Number(product.price) || 0,
    main: product.main,
    quantity: Math.max(1, Number(quantity) || 1),
  }
}

export function addItem(items, product, quantity = 1) {
  const qty = Math.max(1, Number(quantity) || 1)
  const existing = items.find((item) => item.id === product.id)
  if (!existing) return [...items, toCartItem(product, qty)]
  return items.map((item) =>
    item.id === product.id ? { ...item, quantity: item.quantity + qty } : item,
  )
}

export function removeItem(items, id) {
  return items.filter((item) => item.id !== id)
}

export function setQuantity(items, id, quantity) {
  const qty = Math.max(1, Number(quantity) || 1)
  return items.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
}

export const cartCount = (items) => items.reduce((sum, item) => sum + item.quantity, 0)
export const cartSubtotal = (items) => items.reduce((sum, item) => sum + item.price * item.quantity, 0)
