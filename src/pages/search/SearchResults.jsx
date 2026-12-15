import { Link, useSearchParams } from 'react-router'
import { useEffect, useState } from 'react'
import NavbarBackground from '../../components/layout/navbar/navbarBackground/NavbarBackground'
import navBack from '../../assets/img/kidsFashion.jpg'
import { searchProducts } from '../../apis/productApi'
import Product from '../../models/Product'
import './SearchResults.css'

export default function SearchResults() {
    const [searchParams] = useSearchParams()
    const query = (searchParams.get('q') ?? '').trim()
    const [results, setResults] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!query) {
            setResults([])
            setError('')
            setIsLoading(false)
            return undefined
        }

        const controller = new AbortController()
        setIsLoading(true)
        setError('')

        searchProducts(query, { signal: controller.signal })
            .then(({ data }) => {
                const products = Array.isArray(data)
                    ? data
                    : [
                        data?.products,
                        data?.results,
                        data?.data?.products,
                        data?.data?.results,
                        data?.data
                    ].find(Array.isArray) ?? []
                const normalizedProducts = products
                    .map((product, index) => Product.fromApi(product, index))
                    .filter((product) => product.matches(query))

                setResults(normalizedProducts)
            })
            .catch((requestError) => {
                if (requestError.name !== 'CanceledError' && requestError.name !== 'AbortError') {
                    setResults([])
                    setError('Unable to load products. Please try again.')
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoading(false)
            })

        return () => controller.abort()
    }, [query])

    return (
        <>
            <NavbarBackground img={navBack} />
            <main className="container py-5 search-results-page">
                <h1 className="h3 mb-2">Search results</h1>
                {query && !isLoading && !error && <p className="text-muted mb-4">{results.length} products found for “{query}”</p>}
                {!query ? (
                    <p>Enter a search term to find products.</p>
                ) : isLoading ? (
                    <p role="status">Searching products…</p>
                ) : error ? (
                    <p role="alert">{error}</p>
                ) : results.length === 0 ? (
                    <p>No results found</p>
                ) : (
                    <div className="row g-3">
                        {results.map((product) => (
                            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                                <Link to={`/item/${product.slug}`} className="card search-result-card h-100 text-decoration-none text-dark">
                                    <div className="search-result-image">
                                        <img src={product.main} className="card-img-top" alt={product.title} />
                                    </div>
                                    <div className="card-body">
                                        <h2 className="h6 card-title">{product.title}</h2>
                                        <p className="card-text mb-0">${product.price}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </>
    )
}
