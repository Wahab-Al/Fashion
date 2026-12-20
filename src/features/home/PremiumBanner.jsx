import './premium-banner.css'
import { Link } from 'react-router-dom'

export default function PremiumBanner() {
  return (
    <div className="premium-section mb-5">
      <div className="premiumContainer my-5">
        <h2 className="text-center">Premium &amp; Minimalist</h2>
        <p className="premiumContainerText text-center text-light">
          Curated Variety, Tailored for You Explore an expansive collection of premium styles and customizable options. From classic cuts to modern essentials, we provide the versatility you need to define your unique look.
        </p>
        <Link to="/search?q=premium" className="btn rounded-pill px-4 py-2" id="premium-shop-btn">Shop Now</Link>
      </div>
    </div>
  )
}
