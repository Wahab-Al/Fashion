import { Link } from 'react-router-dom'
import logoImg from '@/assets/img/logo.png'

export default function Logo({ bare = false }) {
  const wordmark = (
    <>
      Fash<span><img className="LogoIconImg rounded" src={logoImg} alt="" width={35} height={35} /></span>ion
    </>
  )
  if (bare) return <span>{wordmark}</span>
  return (
    <Link className="navbar-brand mt-1 fs-3" to="/">
      {wordmark}
    </Link>
  )
}
