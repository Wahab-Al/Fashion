import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from '@/features/auth/AuthProvider'
import { CartProvider } from '@/features/cart/CartProvider'
import { ProductsProvider } from '@/features/products/ProductsProvider'

export default function AppProviders({ children }) {
  return (
    <HelmetProvider>
      <AuthProvider>
        <CartProvider>
          <ProductsProvider>{children}</ProductsProvider>
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  )
}
