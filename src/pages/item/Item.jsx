import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import Swal from 'sweetalert2'
import { Helmet } from 'react-helmet-async'
import NavbarBackground from '../../components/layout/navbar/navbarBackground/NavbarBackground'
import navBack from '../../assets/img/kidsFashion.jpg'
import { getProductBySlug, getProductRecord } from '../../apis/productApi'
import Product from '../../models/Product'
import { useAuth } from '../../context/AuthContext'
import './item.css'

const renderStars = (rating) => {
  if (!rating || rating <= 0) return null

  return Array.from({ length: 5 }, (_, index) => {
    const starNumber = index + 1
    const icon = starNumber <= rating
      ? 'bi-star-fill'
      : starNumber - 0.5 <= rating
        ? 'bi-star-half'
        : 'bi-star'

    return <i key={starNumber} className={`stars bi ${icon} text-warning`} />
  })
}

export default function Item() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [item, setItem] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    setIsLoading(true)
    setLoadError('')
    setItem(null)

    getProductBySlug(slug, { signal: controller.signal })
      .then(({ data }) => {
        const record = getProductRecord(data)
        if (!record) {
          setLoadError('Product not found.')
          return
        }
        setItem(Product.fromApi(record))
      })
      .catch((requestError) => {
        if (requestError.name !== 'CanceledError' && requestError.name !== 'AbortError') {
          setLoadError(requestError.response?.status === 404
            ? 'Product not found.'
            : 'Unable to load this product. Please try again.')
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false)
      })

    return () => controller.abort()
  }, [slug])

  const addItemToCart = (quantityToAdd) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItemIndex = cart.findIndex((cartItem) => cartItem.id === item.id)

    if (existingItemIndex >= 0) {
      cart[existingItemIndex].quantity += quantityToAdd
    } else {
      cart.push({ ...item, quantity: quantityToAdd })
    }

    localStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('cartUpdated'))
  }

  const handleAddToCart = () => {
    const quantityToAdd = Math.max(1, Number.parseInt(quantity, 10) || 1)
    addItemToCart(quantityToAdd)

    Swal.fire({
      title: 'Added Successfully!',
      text: `${quantityToAdd} units of ${item.title} added to your bag.`,
      icon: 'success',
      iconColor: 'rgb(255, 123, 0)',
      background: '#1a1a1a',
      color: '#fff',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 2500,
      timerProgressBar: true
    })
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login', { state: { from: `/item/${item.slug}` } })
      return
    }

    addItemToCart(Math.max(1, Number.parseInt(quantity, 10) || 1))
    navigate('/cart')
  }

  if (isLoading) {
    return <div className="container item py-5 text-center" role="status">Loading product...</div>
  }

  if (loadError || !item) {
    return <div className="container item py-5 text-center"><h1>{loadError || 'Product not found.'}</h1></div>
  }

  return (
    <>
      <Helmet>
        <title>{item.title} Fashion Store</title>
        <meta name="description" content={item.description} />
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
              availability: item.number_in_stock > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock'
            },
            ...(item.rating > 0 && {
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: item.rating,
                bestRating: 5
              }
            })
          })}
        </script>
      </Helmet>

      <NavbarBackground img={navBack} />
      <main className="container item py-5">
        <div className="row item-wrapper align-items-center p-4">
          <div className="col-12 col-md-6">
            <div className="img-main-display mb-3">
              <img src={item.main} alt={item.title} className="img-fluid rounded shadow-sm" />
            </div>
            <div className="secondary-img-grid">
              {item.subs.slice(0, 3).map((image, index) => (
                <div className="secondary" key={`${item.id}-${index}`}>
                  <img src={image} alt={`${item.title} view ${index + 1}`} />
                </div>
              ))}
            </div>
            <div className="counter w-25 my-3">
              <input
                type="number"
                min={1}
                max={item.number_in_stock || undefined}
                value={quantity}
                className="counter-inp"
                onChange={(event) => setQuantity(event.target.value)}
              />
            </div>
            <div className="item-btns d-flex gap-2 mt-4">
              <button className="btn btn-dark flex-grow-1 py-2" onClick={handleAddToCart}>Add To Cart</button>
              <button className="btn btn-orange flex-grow-1 py-2 text-white" style={{ backgroundColor: '#ff7b00' }} onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>
          </div>

          <div className="col-12 description-item-img col-md-6">
            <h4 className="fw-bold mb-3">{item.title}</h4>
            <div className="mb-3 d-flex align-items-center gap-2">
              <span className="fs-3 fw-bold text-orange" style={{ color: '#ff7b00' }}>{item.price}€</span>
              {item.oldPrice > 0 && <span className="text-muted text-decoration-line-through">{item.oldPrice}€</span>}
              {item.rating > 0 ? (
                <>
                  {renderStars(item.rating)}
                  <span className="text-warning stars">({item.rating})</span>
                </>
              ) : (
                <span className="text-muted small italic">No rating yet</span>
              )}
            </div>
            <h5 className="fw-bold">Description:</h5>
            <p className="text-muted description-paragraph lh-lg">{item.description}</p>
            <div className="coupon-section mt-5 p-4 bg-light rounded shadow-sm">
              <h6 className="fw-bold text-start">Have a Coupon? Check it now</h6>
              <div className="d-flex mt-3">
                <input type="text" placeholder="Enter your Coupon" className="form-control rounded-0 rounded-start" />
                <button className="btn btn-dark rounded-0 rounded-end px-4">Check</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
