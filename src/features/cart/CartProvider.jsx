import { useCallback, useEffect, useMemo, useState } from 'react'
import { readJSON, writeJSON } from '@/lib/storage'
import { CartContext } from './cart-context'
import { addItem, cartCount, cartSubtotal, removeItem, setQuantity } from './domain/cart'

const STORAGE_KEY = 'cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readJSON(STORAGE_KEY, []))

  useEffect(() => {
    writeJSON(STORAGE_KEY, items)
  }, [items])

  const clear = useCallback(() => setItems([]), [])

  const value = useMemo(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
      add: (product, quantity = 1) => setItems((prev) => addItem(prev, product, quantity)),
      remove: (id) => setItems((prev) => removeItem(prev, id)),
      setQuantity: (id, quantity) => setItems((prev) => setQuantity(prev, id, quantity)),
      clear,
    }),
    [items, clear],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
