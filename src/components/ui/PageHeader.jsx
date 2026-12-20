import './page-header.css'

/** Decorative image band under the navbar (formerly NavbarBackground). */
export default function PageHeader({ image, alt = '' }) {
  return (
    <div className="navBack-bg" aria-hidden={alt === '' || undefined}>
      <img src={image} className="navBack-img w-100" alt={alt} />
    </div>
  )
}
