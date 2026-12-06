import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import formatPrice from '../utils/formatPrice'

const categoryIcons = {
  home: '⌂',
  kitchen: '◌',
  apparel: '✳',
  clothing: '✳',
  electronics: '⌁',
  accessories: '◇',
  default: '✦',
}

export const ProductVisual = ({ product, className = '' }) => {
  const [firstImage] = product.images || []
  const iconKey = Object.keys(categoryIcons).find((key) =>
    product.category?.toLowerCase().includes(key),
  ) || 'default'

  return (
    <div className={`product-visual ${className}`}>
      {firstImage ? (
        <img src={firstImage} alt={product.name} loading="lazy" />
      ) : (
        <span aria-hidden="true">{categoryIcons[iconKey]}</span>
      )}
    </div>
  )
}

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()
  const productId = product._id || product.id
  const outOfStock = product.stock < 1

  return (
    <article className="product-card">
      <Link className="product-card-link" to={`/products/${productId}`}>
        <div className="product-card-media">
          <ProductVisual product={product} />
          {outOfStock && <span className="stock-tag">Sold out</span>}
        </div>
        <div className="product-card-copy">
          <span className="eyebrow">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
      </Link>
      <div className="product-card-bottom">
        <strong>{formatPrice(product.price)}</strong>
        <button
          className="add-button"
          type="button"
          disabled={outOfStock}
          onClick={() => dispatch(addToCart(product))}
          aria-label={`Add ${product.name} to cat`}
        >
          {outOfStock ? 'Unavailable' : 'Add to cart'}
        </button>
      </div>
    </article>
  )
}

export default ProductCard