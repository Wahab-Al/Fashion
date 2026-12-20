import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import searchIcon from '@/assets/img/icons/search.png'
import { productMatches } from '@/domain/product'
import { useProducts } from '@/features/products/useProducts'

export default function SearchBox() {
  const navigate = useNavigate()
  const { products } = useProducts()
  const [searchTerm, setSearchTerm] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  // Derived during render instead of mirrored into state via useEffect.
  const suggestions = useMemo(() => {
    const query = searchTerm.trim()
    if (!query || !isOpen) return []
    return products.filter((product) => productMatches(product, query)).slice(0, 8)
  }, [searchTerm, products, isOpen])

  const close = () => {
    setIsOpen(false)
    setSearchTerm('')
  }

  const submitSearch = (event) => {
    event.preventDefault()
    const query = searchTerm.trim()
    if (!query) return
    setIsOpen(false)
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <div className="search-container position-relative">
      <form className="d-flex mt-1 search-form" role="search" onSubmit={submitSearch}>
        <input
          type="text"
          className="form-control search-inp border-0 bg-transparent"
          placeholder="Search..."
          value={searchTerm}
          aria-label="Search products"
          onChange={(e) => { setSearchTerm(e.target.value); setIsOpen(true) }}
        />
        <button className="search-submit p-0 border-0 bg-transparent" type="submit" aria-label="Search products">
          <img className="searchIcon p-1 rounded" src={searchIcon} alt="" width={25} height={25} />
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul className="search-dropdown list-unstyled position-absolute w-100 bg-white shadow rounded mt-1">
          {suggestions.map((product) => (
            <li key={product.id} className="p-2 border-bottom result-item">
              <Link to={`/item/${product.slug}`} className="text-decoration-none text-dark d-flex align-items-center" onClick={close}>
                <img src={product.main} width={30} height={30} className="me-2 rounded" alt="" />
                <span className="small">{product.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
