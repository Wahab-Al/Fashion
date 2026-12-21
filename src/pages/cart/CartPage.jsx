import './cart.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Elements } from '@stripe/react-stripe-js'
import Swal from 'sweetalert2'
import headerImg from '@/assets/img/misc/cart-header.webp'
import { formatPrice } from '@/lib/format'
import { useAuth } from '@/features/auth/useAuth'
import { useCart } from '@/features/cart/useCart'
import { stripePromise } from '@/features/checkout/stripe'
import CheckoutForm from '@/features/checkout/CheckoutForm'
import PageHeader from '@/components/ui/PageHeader'

export default function CartPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { items, subtotal, setQuantity, remove, clear } = useCart()
  const [showCheckout, setShowCheckout] = useState(false)

  const handleProceedToCheckout = async () => {
    if (!user) {
      const choice = await Swal.fire({
        title: 'Sign in to continue',
        text: 'Please sign in or create an account before checkout.',
        icon: 'info',
        showCancelButton: true,
        showDenyButton: true,
        confirmButtonText: 'Sign In',
        denyButtonText: 'Sign Up',
        cancelButtonText: 'Not now',
        confirmButtonColor: '#ff7b00',
        denyButtonColor: '#212529',
      })
      if (choice.isConfirmed) navigate('/login', { state: { from: '/cart' } })
      else if (choice.isDenied) navigate('/register', { state: { from: '/cart' } })
      return
    }
    setShowCheckout(true)
  }

  const handlePaymentSuccess = () => {
    clear()
    setShowCheckout(false)
  }

  if (items.length === 0) {
    return (
      <>
        <PageHeader image={headerImg} />
        <div className="container cart-container pt-5 text-center">
          <div className="py-5 shadow-sm rounded-4 bg-light border-0 card">
            <div className="card-body">
              <i className="bi bi-cart-x display-1 text-muted mb-4" aria-hidden="true" />
              <h2 className="fw-bold">Your cart is empty</h2>
              <Link to="/" className="btn btn-lg btn-brand rounded-pill px-5 mt-3">Start Shopping</Link>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader image={headerImg} />
      <div className="container cart-container pt-5">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 p-4">
              <h4 className="fw-bold mb-4">Shopping Cart</h4>
              {items.map((item) => (
                <div key={item.id} className="row item-in-cart align-items-center mb-4 pb-3 border-bottom">
                  <div className="col-2 img-cart">
                    <img src={item.main} className="img-fluid rounded" alt={item.title} />
                  </div>
                  <div className="col-4">
                    <h6 className="fw-bold mb-0">{item.title}</h6>
                    <small className="text-muted">{formatPrice(item.price)}</small>
                  </div>
                  <div className="col-3">
                    <div className="d-flex align-items-center border rounded-pill shadow-sm">
                      <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(item.id, item.quantity - 1)} className="btn btn-sm border-0">-</button>
                      <span className="mx-auto fw-bold">{item.quantity}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(item.id, item.quantity + 1)} className="btn btn-sm border-0">+</button>
                    </div>
                  </div>
                  <div className="col-2 text-end fw-bold text-brand">{formatPrice(item.price * item.quantity)}</div>
                  <div className="col-1 text-end">
                    <button type="button" aria-label={`Remove ${item.title}`} onClick={() => remove(item.id)} className="btn btn-sm text-danger border-0">
                      <i className="bi bi-trash" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-light">
              <h5 className="fw-bold mb-4">Order Summary</h5>
              <div className="d-flex justify-content-between mb-4 border-top pt-3">
                <span className="fw-bold fs-5">Total</span>
                <span className="fw-bold fs-5 text-brand">{formatPrice(subtotal)}</span>
              </div>
              {!showCheckout ? (
                <button type="button" onClick={handleProceedToCheckout} className="btn btn-brand w-100 rounded-pill py-3 fw-bold shadow-sm">
                  Proceed to Checkout
                </button>
              ) : stripePromise ? (
                <Elements stripe={stripePromise}>
                  <CheckoutForm totalAmount={subtotal} cartItems={items} onSuccess={handlePaymentSuccess} onCancel={() => setShowCheckout(false)} />
                </Elements>
              ) : (
                <div className="p-3 bg-white rounded shadow" role="alert">
                  <h5 className="mb-2 fw-bold">Card payments are not configured</h5>
                  <p className="mb-3 text-muted">
                    Add your Stripe publishable key as <code>VITE_STRIPE_PUBLISHABLE_KEY</code> in the storefront <code>.env</code>, then restart Vite.
                  </p>
                  <button type="button" onClick={() => setShowCheckout(false)} className="btn btn-light border">Back to cart</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
