import './footer.css'
import { Link } from 'react-router-dom'
import { NAV_LINKS } from '@/data/siteContent'
import Logo from '@/components/ui/Logo'

const SOCIALS = [
  { label: 'Facebook', icon: 'fab fa-facebook-f' },
  { label: 'Instagram', icon: 'fab fa-instagram' },
  { label: 'X (Twitter)', icon: 'fab fa-twitter' },
  { label: 'YouTube', icon: 'fab fa-youtube' },
]

const INFO_LINKS = ['Careers', 'Privacy Policy', 'Terms and Conditions', 'Support']
const PAYMENTS = [
  { label: 'Visa', icon: 'fab fa-cc-visa' },
  { label: 'Mastercard', icon: 'fab fa-cc-mastercard' },
  { label: 'PayPal', icon: 'fab fa-cc-paypal' },
  { label: 'American Express', icon: 'fab fa-cc-amex' },
]

export default function Footer() {
  return (
    <footer className="footer-section pt-5 pb-3">
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-4 col-md-6 mb-4">
            <h2 className="footer-logo mb-3 text-uppercase fw-bold">
              <Logo />
            </h2>
            <p className="footer-desc text-light mb-4">
              Discover the ultimate destination for luxury apparel and trend-setting styles. Elevate your wardrobe with our curated collections of premium clothing, footwear, and accessories. Experience high-end fashion with global delivery.
            </p>
            <div className="social-icons d-flex gap-2">
              {SOCIALS.map((social) => (
                <a key={social.label} href="#social" aria-label={social.label} className="social-link">
                  <i className={social.icon} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-8 col-md-6 mb-4">
            <div className="promo-banner-footer ps-lg-5">
              <h4 className="text-white fw-bold mb-4">
                Women&apos;s Day Special Offer All Branded Sandals are <span className="text-orange">Flat 50% Discount</span>
              </h4>
              <div className="row">
                <div className="col-md-6 mb-4">
                  <h5 className="text-white mb-3 text-uppercase small fw-bold">Useful Links</h5>
                  <ul className="list-unstyled footer-links row">
                    <div className="col-6">
                      {NAV_LINKS.map((link) => (
                        <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
                      ))}
                    </div>
                    <div className="col-6">
                      {INFO_LINKS.map((label) => (
                        <li key={label}><a href="#info">{label}</a></li>
                      ))}
                    </div>
                  </ul>
                </div>
                <div className="col-md-6">
                  <h5 className="text-white mb-3 text-uppercase small fw-bold">Our Store</h5>
                  <p className="text-light small mb-4">29303 Bergen Kreis Celle, Deutschland</p>
                  <h5 className="text-white mb-3 text-uppercase small fw-bold">We Accept:</h5>
                  <div className="payment-icons d-flex gap-2">
                    {PAYMENTS.map((payment) => (
                      <i key={payment.label} className={`${payment.icon} text-white fs-2`} role="img" aria-label={payment.label} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom border-top pt-3 mt-4">
          <div className="row align-items-center">
            <div className="col-md-6">
              <ul className="list-inline mb-0 footer-bottom-links">
                {['Privacy Policy', 'Term of Service', 'Customer Care'].map((label) => (
                  <li className="list-inline-item me-3" key={label}><a href="#info">{label}</a></li>
                ))}
              </ul>
            </div>
            <div className="col-md-6 text-md-end text-center mt-3 mt-md-0">
              <p className="mb-0 text-light small allRights">
                <span>© </span>2026 <span className="text-uppercase">Fashion</span>. All rights reserved. Design by Wahab
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
