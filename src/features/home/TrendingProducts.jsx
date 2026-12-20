import './trending-products.css'
import { useProducts } from '@/features/products/useProducts'
import AsyncState from '@/components/ui/AsyncState'
import ProductCard from '@/components/ui/ProductCard'

export default function TrendingProducts() {
  const { products, isLoading, error } = useProducts()
  const items = products.slice(8, 16)

  return (
    <div className="trending-Items-bg my-4">
      <section className="container-fluid trending-Items">
        <div className="card border-0 bg-black bg-gradient py-3 mb-3 text-center text-light shadow" style={{ width: '100%' }}>
          <div className="card-body">
            <h5 className="card-title text-uppercase fw-bold fs-3">
              <i className="bi bi-book-fill text-warning" aria-hidden="true" /> Our <span>Trending</span> <i className="bi bi-book-fill text-warning" aria-hidden="true" />
            </h5>
          </div>
        </div>
      </section>
      <div className="trending-Items-bg">
        <section className="w-100 d-flex flex-wrap justify-content-center align-items-center gap-2">
          <AsyncState isLoading={isLoading} error={error} isEmpty={!isLoading && !error && items.length === 0} emptyText="No trending products yet.">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AsyncState>
        </section>
      </div>
    </div>
  )
}
