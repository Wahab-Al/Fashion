import './newsletter.css'
import { useState } from 'react'
import subscriptionImg from '@/assets/img/misc/subscription.webp'
import { notifyDone } from '@/lib/notify'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    notifyDone('Subscribed!', 'You will receive our latest updates and offers by email.')
    setEmail('')
  }

  return (
    <div className="subContainer d-md-flex my-4">
      <div className="sub-form">
        <div className="sub-form-container container px-5 text-start">
          <h4 className="ms-1">Join us for <span>FREE</span> to get instant <span>email updates!</span></h4>
          <p className="ms-1">Subscribe and get notified at first on the latest update and offers!</p>
          <form className="inp-btn-container" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder=" your email here"
              className="join-inp ps-3"
              aria-label="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="join-btn">join</button>
          </form>
        </div>
      </div>
      <div className="sub-img">
        <img src={subscriptionImg} alt="" />
      </div>
    </div>
  )
}
