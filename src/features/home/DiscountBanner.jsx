import './discount-banner.css'
import { Link } from 'react-router-dom'

/**
 * One banner component, parametrised by position.
 * Replaces DiscountBannerHelper (which duplicated its whole layout
 * left/right, ignored its `linkto` prop, and had a dead <button>)
 * plus the Mens/WomenDiscountBanner wrappers.
 */
export default function DiscountBanner({ position = 'right', title, percent, description, image, imageAlt, to = '/search?q=fashion' }) {
  const imageBlock = (
    <div className="promotionImgDiv mt-4 mt-md-0 mb-2">
      <img
        src={image}
        className={`promotionImg img-fluid rounded-3 ${position === 'right' ? 'ms-md-5' : 'me-md-5'}`}
        style={{ maxWidth: '430px', height: 'auto' }}
        alt={imageAlt}
      />
    </div>
  )

  const textBlock = (
    <div className="text-start">
      <h2 className="fw-bold">
        {title}
        <span className="discount d-block d-md-inline"> {percent}% Discount</span>
      </h2>
      <p className="text-muted">{description}</p>
      <Link to={to} className="btn promotion-banner-btn rounded-pill px-4 py-2">Shop Now</Link>
    </div>
  )

  return (
    <section className="promotion-div w-100 py-5 px-1 mt-5">
      <div className="container d-block d-md-flex justify-content-center align-items-center">
        {position === 'right' ? (<>{textBlock}{imageBlock}</>) : (<>{imageBlock}{textBlock}</>)}
      </div>
    </section>
  )
}
