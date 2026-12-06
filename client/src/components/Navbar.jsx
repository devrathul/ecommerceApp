import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { clearAuth } from '../redux/slices/authSlice'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const user = useSelector((state) => state.auth.user)
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0),
  )
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const signOut = () => {
    window.localStorage.removeItem('northstar_token')
    window.localStorage.removeItem('northstar_user')
    dispatch(clearAuth())
    setMenuOpen(false)
    navigate('/')
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <div className="top-note">Thoughtful goods, delivered to your door.</div>
      <div className="nav-wrap page-width">
        <button
          className="icon-button mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-glyph">{menuOpen ? '×' : '☰'}</span>
        </button>
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">N&T</span>
          <span>northstar<span className="brand-period">Trends</span></span>
        </Link>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <NavLink to="/" end onClick={closeMenu}>Shop</NavLink>
          {user?.role !== 'admin' && <NavLink to="/contact" onClick={closeMenu}>Our story</NavLink>}
          {user && <NavLink to="/orders" onClick={closeMenu}>Orders</NavLink>}
          {user?.role === 'admin' && <NavLink to="/admin/products" onClick={closeMenu}>Add Product</NavLink>}
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link className="nav-profile" to="/profile" aria-label="Your profile">
                <span className="avatar">{user.name?.slice(0, 1).toUpperCase() || 'U'}</span>
                <span className="nav-user-name">{user.name?.split(' ')[0]}</span>
              </Link>
              <button className="text-button sign-out-button" type="button" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <Link className="text-button sign-in-button" to="/login">Sign in</Link>
          )}
          <Link className="cart-link" to="/cart" aria-label={`Shopping bag, ${cartCount} items`}>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
              </svg>
            </span>
            <span className="cart-label">Cart</span>
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Navbar