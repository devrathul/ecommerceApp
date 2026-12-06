import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import { clearSelectedProduct } from '../redux/slices/productSlice'
import { fetchProductById, fetchRecommendations } from '../redux/thunks/productThunks'
import PageStatus from '../components/PageStatus'
import ProductCard, { ProductVisual } from '../components/ProductCard'
import formatPrice from '../utils/formatPrice'

const ProductDetail = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { selected: product, detailStatus, detailError, recommendations } = useSelector((state) => state.products)

  useEffect(() => {
    dispatch(fetchProductById(id))
    dispatch(fetchRecommendations({ productId: id }))
    return () => dispatch(clearSelectedProduct())
  }, [dispatch, id])

  if (detailStatus === 'loading' || detailStatus === 'idle') return <PageStatus>Opening the details…</PageStatus>
  if (detailStatus === 'failed') return <PageStatus error>{detailError}</PageStatus>
  if (!product) return <PageStatus error>We couldn’t find this product.</PageStatus>

  return (
    <div className="page-width detail-page">
      <div className="breadcrumbs"><Link to="/">Shop</Link><span>/</span><span>{product.category}</span><span>/</span><span>{product.name}</span></div>
      <div className="detail-layout">
        <ProductVisual product={product} className="detail-visual" />
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <strong className="detail-price">{formatPrice(product.price)}</strong>
          <p className="detail-description">{product.description}</p>
          <p className={`stock-note ${product.stock < 1 ? 'stock-note-out' : ''}`}>
            <span />{product.stock > 0 ? `${product.stock} in stock` : 'Currently out of stock'}
          </p>
          <button
            className="button button-dark button-wide"
            type="button"
            disabled={product.stock < 1}
            onClick={() => dispatch(addToCart(product))}
          >
            {product.stock > 0 ? 'Add to bag' : 'Unavailable'}
          </button>
          <div className="detail-promises">
            <span>↗ Secure checkout</span><span>✳ Carefully packed</span><span>♡ Everyday quality</span>
          </div>
        </div>
      </div>
      {recommendations.length > 0 && (
        <section className="recommendation-section detail-recommendations">
          <div className="section-heading"><div><span className="eyebrow">You may also like</span><h2>More to explore</h2></div><Link to="/" className="text-link">View all <span>↗</span></Link></div>
          <div className="product-grid product-grid-featured">
            {recommendations.slice(0, 4).map((item) => <ProductCard key={item._id} product={item} />)}
          </div>
        </section>
      )}
    </div>
  )
}

export default ProductDetail