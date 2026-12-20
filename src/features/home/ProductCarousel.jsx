import './product-carousel.css'
import { useRef, useState } from 'react'
import prevArrow from '@/assets/img/icons/arrow-prev.svg'
import nextArrow from '@/assets/img/icons/arrow-next.svg'
import { useProducts } from '@/features/products/useProducts'
import AsyncState from '@/components/ui/AsyncState'
import ProductCard from '@/components/ui/ProductCard'

export default function ProductCarousel() {
  const { products, isLoading, error } = useProducts()
  const [offset, setOffset] = useState(0)
  const containerRef = useRef(null)

  const moveBy = (direction) => {
    if (!containerRef.current) return
    const visibleWidth = containerRef.current.offsetWidth
    const maxScroll = containerRef.current.scrollWidth - visibleWidth
    setOffset((previous) => {
      const next = previous + direction * (visibleWidth / 2)
      return next > maxScroll ? 0 : Math.max(0, next)
    })
  }

  const items = products.slice(0, 9)

  return (
    <div className="container mt-5 mb-md-1 mt-md-5">
      <h3 className="text-center mb-4">
        top <span className="Carousel-cards-title">SALES</span> this month
      </h3>

      <AsyncState isLoading={isLoading} error={error} isEmpty={!isLoading && !error && items.length === 0} emptyText="No products available.">
        <button type="button" className="arrow-left border-0 bg-transparent p-0" onClick={() => moveBy(-1)} aria-label="Previous products">
          <img src={prevArrow} alt="" />
        </button>

        <div className="card-container w-100 d-flex overflow-hidden justify-content-start align-items-center">
          <div
            ref={containerRef}
            className="d-flex w-100"
            style={{ transform: `translateX(-${offset}px)`, transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)' }}
          >
            {items.map((product) => (
              <ProductCard key={product.id} product={product} variant="gallery" />
            ))}
          </div>
        </div>

        <button type="button" className="arrow-right border-0 bg-transparent p-0" onClick={() => moveBy(1)} aria-label="Next products">
          <img src={nextArrow} alt="" />
        </button>
      </AsyncState>
    </div>
  )
}
