import { useDispatch } from 'react-redux'
import { ProductVisual } from './ProductCard'
import { removeFromCart, setCartQuantity } from '../redux/slices/cartSlice'
import formatPrice from '../utils/formatPrice'

const CartItem = ({ item }) => {
  const dispatch = useDispatch()
  const product = item.product

  return (
    <article className="cart-item">
      <ProductVisual product={product} className="cart-item-visual" />
      <div className="cart-item-details">
        <span className="eyebrow">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{formatPrice(product.price)}</p>
        <label className="quantity-control">
          <span className="sr-only">Quantity for {product.name}</span>
          <button
            type="button"
            aria-label={`Decrease ${product.name} quantity`}
            onClick={() => dispatch(setCartQuantity({ productId: product._id, quantity: item.quantity - 1 }))}
          >−</button>
          <input
            type="number"
            min="1"
            max={product.stock}
            value={item.quantity}
            aria-label={`Quantity for ${product.name}`}
            onChange={(event) => {
              if (event.target.value) {
                dispatch(setCartQuantity({
                  productId: product._id,
                  quantity: Number(event.target.value),
                }))
              }
            }}
          />
          <button
            type="button"
            aria-label={`Increase ${product.name} quantity`}
            disabled={item.quantity >= product.stock}
            onClick={() => dispatch(setCartQuantity({ productId: product._id, quantity: item.quantity + 1 }))}
          >+</button>
        </label>
      </div>
      <div className="cart-item-total">
        <strong>{formatPrice(product.price * item.quantity)}</strong>
        <button className="remove-button" type="button" onClick={() => dispatch(removeFromCart(product._id))}>
          Remove
        </button>
      </div>
    </article>
  )
}

export default CartItem