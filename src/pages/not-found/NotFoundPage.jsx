import './not-found.css'
import { Link } from 'react-router-dom'
import headerImg from '@/assets/img/misc/error-bg.webp'
import PageHeader from '@/components/ui/PageHeader'
import Seo from '@/components/ui/Seo'

export default function NotFoundPage() {
  return (
    <>
      <Seo title="404 Not Found Fashion Store" description="Page not found." />
      <PageHeader image={headerImg} />
      <div className="container error-container vh-100 d-flex align-items-center justify-content-center text-center">
        <div>
          <h1 className="display-1 fw-bold text-brand" style={{ fontSize: '120px' }}>404</h1>
          <h2 className="fw-bold mb-3">Oops! Page Not Found</h2>
          <p className="text-muted mb-4">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link to="/" className="btn btn-lg btn-brand rounded-pill px-5 py-3 shadow-sm">Back to Shopping</Link>
        </div>
      </div>
    </>
  )
}
