import { useState, useRef } from 'react'
import { Link } from 'react-router'
import { useProducts } from '../../../context/ProductsContext'
import Prev from '../../../assets/img/products-carousel/arrow-prev.svg'
import Next from '../../../assets/img/products-carousel/arrow-next.svg'
import './carouselCards.css'

export default function CarouselCards() {
    const [offset, setOffset] = useState(0)
    const containerRef = useRef(null)
    const { products, isLoading, error } = useProducts()

    const moveNext = () => {
        if (!containerRef.current) return

        const visibleWidth = containerRef.current.offsetWidth
        const maxScroll = containerRef.current.scrollWidth - visibleWidth
        setOffset((previousOffset) => {
            const nextOffset = previousOffset + visibleWidth / 2
            return nextOffset > maxScroll ? 0 : nextOffset
        })
    }

    const movePrev = () => {
        if (!containerRef.current) return

        const visibleWidth = containerRef.current.offsetWidth
        setOffset((previousOffset) => Math.max(0, previousOffset - visibleWidth / 2))
    }

    return (
        <div className="container mt-5 mb-md-1 mt-md-5">
            <h3 className="text-center mb-4">
                top <span className="Carousel-cards-title">SALES</span> this month
            </h3>

            {isLoading ? (
                <p className="text-center" role="status">Loading products...</p>
            ) : error ? (
                <p className="text-center" role="alert">{error}</p>
            ) : products.length === 0 ? (
                <p className="text-center">No products available.</p>
            ) : (
                <>
                    <button className="arrow-left border-0 bg-transparent p-0" onClick={movePrev} aria-label="Previous products">
                        <img src={Prev} alt="" />
                    </button>

                    <div className="card-container w-100 d-flex overflow-hidden justify-content-start align-items-center">
                        <div
                            ref={containerRef}
                            className="d-flex w-100"
                            style={{
                                transform: `translateX(-${offset}px)`,
                                transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)'
                            }}
                        >
                            {products.slice(0, 9).map((product) => (
                                <Link
                                    key={product.id}
                                    to={`/item/${product.slug}`}
                                    className="card col-12 col-md-6 col-lg-3 col-xl-2 overflow-hidden m-3 pic border border-0 text-decoration-none text-reset"
                                >
                                    <div className="row g-0 cardCarousel">
                                        <div className="col-md-9 col-12 p-md-0 overflow-hidden bigImg-container">
                                            <img src={product.main} className="img-fluid carousel-card-img-big w-100 h-100" alt={product.title} />
                                        </div>
                                        <div className="col-md-3 col-12 d-flex d-md-block overflow-hidden small-Img-container">
                                            {product.subs.slice(0, 3).map((image, index) => (
                                                <div className="secondary-pics ms-md-1 mb-md-1 w-100 overflow-hidden" key={`${product.id}-${index}`}>
                                                    <img className="w-100 carousel-card-img-small" src={image} alt={`${product.title} view ${index + 1}`} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <button className="arrow-right border-0 bg-transparent p-0" onClick={moveNext} aria-label="Next products">
                        <img src={Next} alt="" />
                    </button>
                </>
            )}
        </div>
    )
}
