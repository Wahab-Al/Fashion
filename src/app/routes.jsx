import { lazy } from 'react'
import { Route, Routes } from 'react-router-dom'

const HomePage = lazy(() => import('@/pages/home/HomePage'))
const AboutPage = lazy(() => import('@/pages/about/AboutPage'))
const CartPage = lazy(() => import('@/pages/cart/CartPage'))
const ContactPage = lazy(() => import('@/pages/contact/ContactPage'))
const ItemPage = lazy(() => import('@/pages/item/ItemPage'))
const SearchPage = lazy(() => import('@/pages/search/SearchPage'))
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'))
const LogoutPage = lazy(() => import('@/pages/logout/LogoutPage'))
const NotFoundPage = lazy(() => import('@/pages/not-found/NotFoundPage'))

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/cart" element={<CartPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/item/:slug" element={<ItemPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/logout" element={<LogoutPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
