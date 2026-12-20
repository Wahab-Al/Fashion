import { Suspense } from 'react'
import AppHeader from '@/components/layout/AppHeader'
import Footer from '@/components/layout/Footer'
import AppRoutes from './routes'
import ScrollToTop from './ScrollToTop'

function PageLoader() {
  return (
    <div className="page-loader">
      <div className="spinner-border custom-spinner" role="status">
        <span className="visually-hidden">Loading…</span>
      </div>
      <h5 className="mt-3 fw-light text-secondary">Getting ready…</h5>
    </div>
  )
}

export default function App() {
  return (
    <>
      <AppHeader />
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <AppRoutes />
      </Suspense>
      <Footer />
    </>
  )
}
