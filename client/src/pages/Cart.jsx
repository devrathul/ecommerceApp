import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import CartItem from '../components/CartItem'
import { clearCart } from '../redux/slices/cartSlice'
import { createOrder } from '../redux/thunks/orderThunks'
import formatPrice from '../utils/formatPrice'

const Cart = () => {
  const [address, setAddress] = useState({})
  const [checkoutError, setCheckoutError] = useState('')
  const items = useSelector((state) => state.cart.items)
  const user = useSelector((state) => state.auth.user)
  const createStatus = useSelector((state) => state.orders.createStatus)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  )

  const addressValues = {
    name: user?.name || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    postalCode: user?.address?.postalCode || '',
    country: user?.address?.country || '',
    ...address,
  }

  const updateAddress = (event) => {
    setAddress((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleCheckout = async (event) => {
    event.preventDefault()
    setCheckoutError('')
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/cart' } } })
      return
    }

    const result = await dispatch(createOrder({
      items: items.map((item) => ({
        productId: item.product._id,
        quantity: item.quantity,
      })),
      shippingAddress: addressValues,
      paymentMethod: 'cash_on_delivery',
    }))
    if (createOrder.fulfilled.match(result)) {
      dispatch(clearCart())
      navigate('/orders', { state: { orderPlaced: true } })
    } else {
      setCheckoutError(result.payload || 'We could not place the order.')
    }
  }

  if (items.length === 0) {
    return (
      <main className="page-width cart-page">
        <div className="page-title"><span className="eyebrow">Your Cart</span><h1>A little room for something good.</h1></div>
        <div className="empty-state cart-empty">
          <span className="empty-icon">⌑</span>
          <h2>Your cart is taking a breather</h2>
          <p>Find something lovely in the collection and it’ll be right here.</p>
          <Link className="button button-dark" to="/">Explore the collection</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page-width cart-page">
      <div className="page-title page-title-row">
        <div><span className="eyebrow">Your Cart · {items.reduce((sum, item) => sum + item.quantity, 0)} items</span><h1>Good choices.</h1></div>
        <Link className="text-link" to="/">Keep browsing <span>↗</span></Link>
      </div>
      <div className="cart-layout">
        <section className="cart-list" aria-label="Items in your cart">
          {items.map((item) => <CartItem key={item.product._id} item={item} />)}
        </section>
        <aside className="checkout-panel">
          <span className="eyebrow">Almost yours</span>
          <h2>Delivery details</h2>
          {user ? (
            <form className="form-stack checkout-form" onSubmit={handleCheckout}>
              <label className="form-field"><span>Full name</span><input name="name" autoComplete="name" required maxLength="100" value={addressValues.name} onChange={updateAddress} /></label>
              <label className="form-field"><span>Phone</span><input name="phone" type="tel" autoComplete="tel" required maxLength="30" value={addressValues.phone} onChange={updateAddress} /></label>
              <label className="form-field"><span>Street address</span><input name="street" autoComplete="street-address" required maxLength="160" value={addressValues.street} onChange={updateAddress} /></label>
              <div className="form-row">
                <label className="form-field"><span>City</span><input name="city" autoComplete="address-level2" required maxLength="80" value={addressValues.city} onChange={updateAddress} /></label>
                <label className="form-field"><span>Postal code</span><input name="postalCode" autoComplete="postal-code" required maxLength="20" value={addressValues.postalCode} onChange={updateAddress} /></label>
              </div>
              <div className="form-row">
                <label className="form-field"><span>State / region</span><input name="state" autoComplete="address-level1" maxLength="80" value={addressValues.state} onChange={updateAddress} /></label>
                <label className="form-field"><span>Country</span><input name="country" autoComplete="country-name" required maxLength="80" value={addressValues.country} onChange={updateAddress} /></label>
              </div>
              <div className="payment-note"><span>✓</span><span><b>Cash on delivery</b><small>Pay when your order arrives.</small></span></div>
              <div className="checkout-total"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
              <p className="checkout-hint">Shipping is arranged after your order is placed.</p>
              {checkoutError && <div className="notice notice-error" role="alert">{checkoutError}</div>}
              <button className="button button-dark button-wide" type="submit" disabled={createStatus === 'loading'}>
                {createStatus === 'loading' ? 'Placing your order…' : 'Place order'}
              </button>
              <p className="secure-note">Your order total is calculated securely by the server.</p>
            </form>
          ) : (
            <div className="form-stack">
              <p className="form-intro">Sign in to add delivery details and finish your order.</p>
              <div className="checkout-total"><span>Subtotal</span><strong>{formatPrice(total)}</strong></div>
              <button className="button button-dark button-wide" type="button" onClick={() => navigate('/login', { state: { from: { pathname: '/cart' } } })}>Sign in to checkout</button>
              <p className="secure-note">New here? <Link className="text-link" to="/login">Create an account</Link></p>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}

export default Cart