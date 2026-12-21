import './auth.css'
import headerImg from '@/assets/img/auth/login-header.webp'
import PageHeader from '@/components/ui/PageHeader'
import Seo from '@/components/ui/Seo'
import AuthForm from './AuthForm'

export default function LoginPage() {
  return (
    <>
      <Seo title="Sign In Fashion Store" description="Sign in to your Fashion Store account." />
      <PageHeader image={headerImg} />
      <main className="auth-page">
        <div className="container py-3 auth__form-container">
          <AuthForm mode="login" />
        </div>
      </main>
    </>
  )
}
