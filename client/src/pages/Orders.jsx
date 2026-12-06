import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import PageStatus from '../components/PageStatus'
import { cancelOrder, fetchOrders, updateOrderStatus } from '../redux/thunks/orderThunks'
import formatPrice from '../utils/formatPrice'

const Orders = () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const { items, status, error } = useSelector((state) => state.orders)
  const isAdmin = useSelector((state) => state.auth.user?.role === 'admin')
  const nextStatuses = {
    pending: ['processing', 'cancelled'],
    processing: ['shipped', 'cancelled'],
    shipped: ['delivered'],
    delivered: [],
    cancelled: [],
  }

  useEffect(() => {
    dispatch(fetchOrders())
  }, [dispatch])

  const handleCancel = (orderId) => {
    if (window.confirm('Cancel this pending order?')) dispatch(cancelOrder(orderId))
  }

  return (
    <main className="page-width orders-page">
      <div className="page-title"><span className="eyebrow">Your Northstar</span><h1>Order history</h1><p>All the good things you’ve brought home.</p></div>
      {location.state?.orderPlaced && <div className="notice notice-success order-success" role="status">Your order is in. Thanks for choosing thoughtfully.</div>}
      {error && status !== 'failed' && <div className="notice notice-error" role="alert">{error}</div>}
      {status === 'loading' && <PageStatus>Gathering your orders…</PageStatus>}
      {status === 'failed' && <PageStatus error action={<button className="button button-outline" onClick={() => dispatch(fetchOrders())}>Try again</button>}>{error}</PageStatus>}
      {status === 'succeeded' && items.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">↗</span><h2>No orders just yet</h2>
          <p>Your next favourite might be waiting in the collection.</p>
          <Link className="button button-dark" to="/">Start exploring</Link>
        </div>
      )}
      {items.length > 0 && (
        <div className="order-list">
          {items.map((order) => (
            <article className="order-card" key={order._id}>
              <div className="order-card-heading">
                <div><span className="eyebrow">Order placed</span><strong>{new Date(order.createdAt).toLocaleDateString()}</strong></div>
                <span className={`status-pill status-${order.status}`}>{order.status}</span>
              </div>
              <div className="order-lines">
                {order.items.map((item, index) => (
                  <div className="order-line" key={`${item.product}-${index}`}>
                    <span>{item.name} <small>× {item.quantity}</small></span>
                    <strong>{formatPrice(item.unitPrice * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div className="order-card-bottom">
                <span>{order.shippingAddress?.city}, {order.shippingAddress?.country}</span>
                <strong>Total {formatPrice(order.totalAmount)}</strong>
              </div>
              {isAdmin && nextStatuses[order.status]?.length > 0 && (
                <label className="order-status-control">
                  <span>Update status</span>
                  <select
                    value={order.status}
                    onChange={(event) => dispatch(updateOrderStatus({ orderId: order._id, status: event.target.value }))}
                  >
                    <option value={order.status}>{order.status}</option>
                    {nextStatuses[order.status].map((nextStatus) => <option key={nextStatus} value={nextStatus}>{nextStatus}</option>)}
                  </select>
                </label>
              )}
              {!isAdmin && order.status === 'pending' && (
                <button className="remove-button order-cancel" type="button" onClick={() => handleCancel(order._id)}>Cancel order</button>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default Orders