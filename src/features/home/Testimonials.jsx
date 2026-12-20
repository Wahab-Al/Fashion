import './testimonials.css'
import { testimonials } from '@/data/siteContent'

export default function Testimonials() {
  return (
    <>
      <h2 className="customer-title text-uppercase text-center">Customers <span className="text-dark">Voices</span></h2>
      <div id="testimonialCarousel" className="carousel slide py-5" data-bs-ride="carousel" aria-label="Customer testimonials">
        <div className="carousel-indicators mb-n5">
          <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Show testimonials" />
          <button type="button" data-bs-target="#testimonialCarousel" data-bs-slide-to="1" aria-label="Show more testimonials" />
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="container">
              <div className="row">
                {testimonials.map((customer) => (
                  <div className="col-md-4 col-12 mb-4" key={customer.name}>
                    <div className="testimonial-card">
                      <div className="quote-box">
                        <i className="fas fa-quote-left mb-3" aria-hidden="true" />
                        <p>{customer.quote}</p>
                      </div>
                      <div className="customer-info mt-3 text-center">
                        <img src={customer.image} className="user-img mb-2" alt={customer.name} />
                      </div>
                      <h5 className="fw-bold text-center">{customer.name}</h5>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
