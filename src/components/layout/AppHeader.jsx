import './header.css'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import cartIcon from '@/assets/img/icons/cart.png'
import fingerIcon from '@/assets/img/icons/finger.png'
import userIcon from '@/assets/img/icons/user.png'
import { logoutUser } from '@/services/authService'
import { notifyDone } from '@/lib/notify'
import { NAV_LINKS } from '@/data/siteContent'
import { useAuth } from '@/features/auth/useAuth'
import { useCart } from '@/features/cart/useCart'
import Logo from '@/components/ui/Logo'
import SearchBox from './SearchBox'

export default function AppHeader() {
  const { user, logout } = useAuth()
  const { count: cartCount } = useCart()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logoutUser()
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      logout()
      await notifyDone('Logged out successfully')
      navigate('/')
    }
  }

  return (
    <header>
      <div className="top-header">
        <h6 className="top-header-h6 text-uppercase ms-2 p-1">
          upto 30% off on all styles,
          <a href="/search?q=fashion" className="text-lowercase text-decoration-none text-dark">
            Click Here For <img src={fingerIcon} width={20} height={20} alt="" />
            <span className="top-header-link">More Details</span>
          </a>
        </h6>
        <div className="top-header-right d-flex align-items-center">
          {user ? (
            <div className="d-flex align-items-center gap-2">
              <span className="welcome-text small fw-bold">Hi, {user.name}</span>
              <button type="button" onClick={handleLogout} className="btn btn-link text-danger small text-decoration-none p-0">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/register" aria-label="Register or sign in">
              <img src={userIcon} alt="" width={30} height={30} className="userIcon" />
            </Link>
          )}
          <Link to="/cart" className="top-btn-header rounded rounded-4 ms-2 position-relative">
            Cart
            <img className="CartIconImg ms-1" src={cartIcon} alt="" width={20} height={20} />
            {cartCount > 0 && (
              <span className="cart-counter position-absolute top-0 translate-middle badge rounded-pill btn-brand" style={{ fontSize: '0.6rem' }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav className="navbar navbar-expand-lg bg-body-transparent mt-5">
        <div className="container-fluid">
          <Logo />
          <SearchBox />

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse container-fluid mt-3" id="navbarSupportedContent">
            <ul className="navbar-nav nav-list bg-transparent rounded ms-auto mb-2 mb-lg-0">
              {NAV_LINKS.slice(0, 2).map((link) => (
                <li className="nav-item mb-1" key={link.to}>
                  <NavLink className="nav-link" to={link.to}>{link.label}</NavLink>
                </li>
              ))}
              <li className="nav-item mb-1 dropdown">
                <a className="nav-link dropdown-toggle" href="#shopping" role="button" data-bs-toggle="dropdown">shopping</a>
                <ul className="dropdown-menu mb-1">
                  <li><a className="dropdown-item" href="/search?q=tech">Tech lobby</a></li>
                  <li><a className="dropdown-item" href="/search?q=fashion">Women &amp; Men</a></li>
                  <li><a className="dropdown-item" href="/search?q=baby">Teenager &amp; Baby</a></li>
                </ul>
              </li>
              <li className="nav-item mb-1">
                <NavLink className="nav-link" to="/contact">Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}
