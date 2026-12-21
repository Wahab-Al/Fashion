import './Contact.css'
import { useState } from 'react'
import headerImg from '@/assets/img/misc/contact-header.webp'
import { notifyDone } from '@/lib/notify'
import PageHeader from '@/components/ui/PageHeader'
import Seo from '@/components/ui/Seo'

const HOURS = [
  {
    title: 'Business Service:',
    lines: ['Monday to Friday 8.00 am - 6.00 pm', 'Saturday and Sunday - Closed'],
  },
  {
    title: 'Customer support:',
    lines: ['Monday to Friday 8.00 am - 6.00 pm', 'Saturday 10.00 am - 4.00 pm', 'Sunday - Closed'],
  },
]

const FIELDS = [
  { name: 'name', type: 'text', placeholder: 'Name', autoComplete: 'name' },
  { name: 'email', type: 'email', placeholder: 'Email', autoComplete: 'email' },
  { name: 'subject', type: 'text', placeholder: 'Subject' },
]

export default function ContactPage() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    notifyDone('Message sent', 'Thanks for reaching out - we will reply soon.')
    setValues({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <>
      <Seo title="Contact Us Fashion Store" description="Get in touch with Fashion Store for any questions or support." />
      <PageHeader image={headerImg} />
      <div className="contact-main">
        <h2 className="text-center my-4">You Find Our <span>Location</span></h2>
        <div className="container d-md-flex justify-content-between py-5">
          <div className="address-div my-auto px-3">
            <div className="get-in-touch">
              <h4>Get In <span>Touch</span></h4>
              <p><span>Call Us:</span> +(49)00000000</p>
              <p><span>E-mail:</span> info@fashion.gmx</p>
              <p>29303 Bergen Kreis Celle, Deutschland</p>
            </div>
            <div className="working-hours">
              <h4>Working <span>Hours</span></h4>
              {HOURS.map((block) => (
                <div key={block.title}>
                  <h5>{block.title}</h5>
                  <p>{block.lines.join('\n')}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="address-map px-3">
            <iframe
              className="rounded rounded-4 map"
              title="Fashion Store location map"
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2422.0199741094234!2d10.08083254786991!3d52.623483159367154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sde!2sde!4v1763702834459!5m2!1sde!2sde"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <section className="contact-section">
          <div className="contact-container">
            <h2 className="form-title">FILL OUT THE FORM</h2>
            <form className="contact-form-grid" onSubmit={handleSubmit}>
              {FIELDS.map((field) => (
                <input
                  key={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  className="form-input"
                  aria-label={field.placeholder}
                  autoComplete={field.autoComplete}
                  required
                  value={values[field.name]}
                  onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                />
              ))}
              <textarea
                placeholder="Message"
                className="form-textarea"
                aria-label="Message"
                required
                value={values.message}
                onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
              />
              <button type="submit" className="submit-btn">Send</button>
            </form>
          </div>
        </section>
      </div>
    </>
  )
}
