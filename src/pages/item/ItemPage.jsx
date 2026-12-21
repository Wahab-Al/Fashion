import './item.css'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import headerImg from '@/assets/img/misc/page-header.webp'
import { fetchProductBySlug } from '@/services/productService'
import { useAsyncData } from '@/hooks/useAsyncData'
import { formatPrice } from '@/lib/format'
import { notifyAddedToCart } from '@/lib/notify'
import { useAuth } from '@/features/auth/useAuth'
import { useCart } from '@/features/cart/useCart'
import PageHeader from '@/components/ui/PageHeader'
import RatingStars from '@/components/ui/RatingStars'
import Seo from '@/components/ui/Seo'

export default function ItemPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const { add } = useCart()
  const [quantity, setQuantity] = useState(1)

  const { data: item, isLoading, error } = useAsyncData(
    (signal) => fetchProductBySlug(slug, { signal }),
    [slug],
  )

  const quantityToAdd = Math.max(1, Number.parseInt(quantity, 10) || 1)

  const handleAddToCart = () => {
    add(item, quantityToAdd)
    notifyAddedToCart(item.title, quantityToAdd)
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login', { state: { from: `/item/${item.slug}` } })
      return
    }
    add(item, quantityToAdd)
    navigate('/cart')
  }

  if (isLoading) {
    return <div className="container item py-5 text-center" role="status">Loading product…</div>
  }

  if (error || !item) {
    return (
      <div className="container item py-5 text-center">
        <h1>{error?.includes('404') || !error ? 'Product not found.' : 'Unable to load this product. Please try again.'}</h1>
      </div>
    )
  }

  return (
    <>
      <Seo title={`${item.title} Fashion Store`} description={item.description}>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: item.title,
            image: item.main,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'EUR',
              availability: item.numberInStock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            },
            ...(item.rating > 0 && {
              aggregateRating: { '@type': 'AggregateRating', ratingValue: item.rating, bestRating: 5 },
            }),
          })}
        </script>
      </Seo>

      <PageHeader image={headerImg} />
      <main className="container item py-5">
        <div className="row item-wrapper align-items-center p-4">
          <div className="col-12 col-md-6">
            <div className="img-main-display mb-3">
              <img src={item.main} alt={item.title} className="img-fluid rounded shadow-sm" />
            </div>
            <div className="secondary-img-grid">
              {item.subs.slice(0, 3).map((image, index) => (
                <div className="secondary" key={`${item.id}-${index}`}>
                  <img src={image} alt="" />
                </div>
              ))}
            </div>
            <div className="counter w-25 my-3">
              <input
                type="number"
                min={1}
                max={item.numberInStock || undefined}
                value={quantity}
                className="counter-inp"
                aria-label="Quantity"
                onChange={(event) => setQuantity(event.target.value)}
              />
            </div>
            <div className="item-btns d-flex gap-2 mt-4">
              <button type="button" className="btn btn-dark flex-grow-1 py-2" onClick={handleAddToCart}>Add To Cart</button>
              <button type="button" className="btn btn-brand flex-grow-1 py-2" onClick={handleBuyNow}>Buy Now</button>
            </div>
          </div>

          <div className="col-12 description-item-img col-md-6">
            <h4 className="fw-bold mb-3">{item.title}</h4>
            <div className="mb-3 d-flex align-items-center gap-2">
              <span className="fs-3 fw-bold text-brand">{formatPrice(item.price)}</span>
              {item.oldPrice > 0 && <span className="text-muted text-decoration-line-through">{formatPrice(item.oldPrice)}</span>}
              {item.rating > 0 ? <RatingStars rating={item.rating} /> : <span className="text-muted small fst-italic">No rating yet</span>}
            </div>
            <h5 className="fw-bold">Description:</h5>
            <p className="text-muted description-paragraph lh-lg">{item.description}</p>
            <div className="coupon-section mt-5 p-4 bg-light rounded shadow-sm">
              <h6 className="fw-bold text-start">Have a Coupon? Check it now</h6>
              <div className="d-flex mt-3">
                <input type="text" placeholder="Enter your Coupon" className="form-control rounded-0 rounded-start" aria-label="Coupon code" />
                <button type="button" className="btn btn-dark rounded-0 rounded-end px-4">Check</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
