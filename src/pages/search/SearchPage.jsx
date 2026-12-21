import './search-results.css'
import { useSearchParams } from 'react-router-dom'
import headerImg from '@/assets/img/misc/page-header.webp'
import { searchProducts } from '@/services/productService'
import { productMatches } from '@/domain/product'
import { useAsyncData } from '@/hooks/useAsyncData'
import PageHeader from '@/components/ui/PageHeader'
import ProductCard from '@/components/ui/ProductCard'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = (searchParams.get('q') ?? '').trim()

  const { data, isLoading, error } = useAsyncData(
    async (signal) => {
      if (!query) return []
      const products = await searchProducts(query, { signal })
      return products.filter((product) => productMatches(product, query))
    },
    [query],
  )

  const results = data ?? []

  return (
    <>
      <PageHeader image={headerImg} />
      <main className="container py-5 search-results-page">
        <h1 className="h3 mb-2">Search results</h1>
        {query && !isLoading && !error && (
          <p className="text-muted mb-4">{results.length} products found for “{query}”</p>
        )}
        {!query ? (
          <p>Enter a search term to find products.</p>
        ) : isLoading ? (
          <p role="status">Searching products…</p>
        ) : error ? (
          <p role="alert">{error.includes('Network') ? error : 'Unable to load products. Please try again.'}</p>
        ) : results.length === 0 ? (
          <p>No results found</p>
        ) : (
          <div className="row g-3">
            {results.map((product) => (
              <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                <ProductCard product={product} variant="search" />
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
