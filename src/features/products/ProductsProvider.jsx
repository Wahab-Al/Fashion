import { useMemo } from 'react'
import { useAsyncData } from '@/hooks/useAsyncData'
import { fetchProducts } from '@/services/productService'
import { ProductsContext } from './products-context'

export function ProductsProvider({ children }) {
  const { data, isLoading, error } = useAsyncData((signal) => fetchProducts({ signal }), [])

  const value = useMemo(
    () => ({ products: data ?? [], isLoading, error }),
    [data, isLoading, error],
  )

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}
