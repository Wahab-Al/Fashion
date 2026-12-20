import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js'
import Swal from 'sweetalert2'
import { createOrder } from '@/services/orderService'
import { getErrorMessage } from '@/services/httpClient'
import { formatPrice } from '@/lib/format'

export default function CheckoutForm({ totalAmount, cartItems, onSuccess, onCancel }) {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentIntent, setPaymentIntent] = useState(null)
  const [authoritativeTotal, setAuthoritativeTotal] = useState(totalAmount)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!stripe || !elements) return

    setIsProcessing(true)
    try {
      // The API owns order pricing and contacts the payment gateway over gRPC.
      // Reuse the same intent after a card-entry failure to avoid duplicate orders.
      let intent = paymentIntent
      if (!intent) {
        const { order, payment } = await createOrder(cartItems)
        if (!payment?.clientSecret) throw new Error('The payment service did not return a client secret.')
        intent = payment
        setPaymentIntent(intent)
        setAuthoritativeTotal(Number(order.total_price))
      }

      const result = await stripe.confirmCardPayment(intent.clientSecret, {
        payment_method: { card: elements.getElement(CardElement) },
      })

      if (result.error) {
        Swal.fire('Error', result.error.message, 'error')
        return
      }

      if (result.paymentIntent.status === 'succeeded') {
        await Swal.fire({
          title: 'Processing…',
          allowOutsideClick: false,
          showConfirmButton: false,
          didOpen: () => Swal.showLoading(),
          timer: 1500,
        })
        await Swal.fire({
          icon: 'success',
          title: 'Thank you for your order!',
          text: 'Payment Successful!',
          showConfirmButton: false,
          timer: 2000,
        })
        onSuccess()
        navigate('/')
      }
    } catch (error) {
      Swal.fire('Payment could not be started', getErrorMessage(error, 'Something went wrong with the server.'), 'error')
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow">
      <h5 className="mb-4 fw-bold">Enter Card Details</h5>
      <div className="p-3 border rounded mb-3">
        <CardElement
          options={{
            style: {
              base: { fontSize: '16px', color: '#424770', '::placeholder': { color: '#aab7c4' } },
              invalid: { color: '#9e2146' },
            },
          }}
        />
      </div>
      <div className="d-flex gap-2">
        <button type="submit" disabled={!stripe || isProcessing} className="btn btn-brand w-100 fw-bold">
          {isProcessing ? 'Processing…' : `Pay ${formatPrice(authoritativeTotal)}`}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-light border">Cancel</button>
      </div>
    </form>
  )
}
