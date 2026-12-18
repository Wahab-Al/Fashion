import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getProductRecords, getProducts } from '../apis/productApi'
import Product from '../models/Product'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    getProducts({ signal: controller.signal })
      .then(({ data }) => {
        setProducts(getProductRecords(data).map((product, index) => Product.fromApi(product, index)))
        setError('')
      })
      .catch((requestError) => {
        if (requestError.name !== 'CanceledError' && requestError.name !== 'AbortError') {
          setError('Unable to load products. Please try again.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [])

  const value = useMemo(() => ({ products, isLoading, error }), [products, isLoading, error])
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export function useProducts() {
  const context = useContext(ProductsContext)
  if (!context) throw new Error('useProducts must be used inside ProductsProvider')
  return context
}
