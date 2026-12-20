import { Link } from 'react-router-dom'
import { formatPrice } from '@/lib/format'
import { notifyAddedToCart } from '@/lib/notify'
import { useCart } from '@/features/cart/useCart'

/**
 * One product card for the whole app.
 * Replaces three near-identical hand-rolled cards (trending grid,
 * top-sales carousel, search results) plus three copies of the
 * "add to localStorage cart + toast" handler.
 *
 * variant="standard"  trending grid card, with Cart/View actions
 * variant="search"    whole-card link used by the search page
 * variant="gallery"   carousel card with thumbnail column
 */
export default function ProductCard({ product, variant = 'standard', onAddToCart }) {
  const { add } = useCart()
  const itemPath = `/item/${product.slug}`

  const handleAddToCart = () => {
    add(product)
    notifyAddedToCart(product.title)
    onAddToCart?.(product)
  }

  if (variant === 'gallery') {
    return (
      <Link to={itemPath} className="card col-12 col-md-6 col-lg-3 col-xl-2 overflow-hidden m-3 pic border border-0 text-decoration-none text-reset">
        <div className="row g-0 cardCarousel">
          <div className="col-md-9 col-12 p-md-0 overflow-hidden bigImg-container">
            <img src={product.main} className="img-fluid carousel-card-img-big w-100 h-100" alt={product.title} />
          </div>
          <div className="col-md-3 col-12 d-flex d-md-block overflow-hidden small-Img-container">
            {product.subs.slice(0, 3).map((image, index) => (
              <div className="secondary-pics ms-md-1 mb-md-1 w-100 overflow-hidden" key={`${product.id}-${index}`}>
                <img className="w-100 carousel-card-img-small" src={image} alt="" />
              </div>
            ))}
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'search') {
    return (
      <Link to={itemPath} className="card search-result-card h-100 text-decoration-none text-dark">
        <div className="search-result-image">
          <img src={product.main} className="card-img-top" alt={product.title} />
        </div>
        <div className="card-body">
          <h2 className="h6 card-title">{product.title}</h2>
          <p className="card-text mb-0">{formatPrice(product.price)}</p>
        </div>
      </Link>
    )
  }

  return (
    <div className="card item-card position-relative shadow border-0 m-xl-3" style={{ width: '18rem' }}>
      <img src={product.main} alt={product.title} className="card-img-top" />
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="card-title text-uppercase">{product.title}</h5>
        </div>
        <p className="card-text text-truncate">{product.description}</p>
      </div>
      <button type="button" className="cart-btn-out text-dark" onClick={handleAddToCart}>
        Cart
      </button>
      <Link to={itemPath} className="view-btn-out text-decoration-none text-dark text-center pt-1">
        view
      </Link>
    </div>
  )
}
