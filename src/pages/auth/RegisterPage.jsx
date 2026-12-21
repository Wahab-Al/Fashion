import './auth.css'
import headerImg from '@/assets/img/auth/register-header.webp'
import PageHeader from '@/components/ui/PageHeader'
import Seo from '@/components/ui/Seo'
import AuthForm from './AuthForm'

export default function RegisterPage() {
  return (
    <>
      <Seo title="Create Account Fashion Store" description="Create your Fashion Store account and start shopping." />
      <PageHeader image={headerImg} />
      <main className="auth-page">
        <div className="container py-3 auth__form-container">
          <AuthForm mode="register" />
        </div>
      </main>
    </>
  )
}
