import { useContext } from 'react'
import { ProductsContext } from './products-context'

/** The catalog loaded once at startup (header search + home sections). */
export function useProducts() {
  const context = useContext(ProductsContext)
  if (!context) throw new Error('useProducts must be used inside <ProductsProvider>')
  return context
}
