import { useCallback, useEffect, useState } from 'react'
import api, { getErrorMessage } from '../api/axiosInstance'
import PageStatus from '../components/PageStatus'
import { ProductVisual } from '../components/ProductCard'

const emptyForm = { name: '', description: '', price: '', category: '', stock: '', images: '' }

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [status, setStatus] = useState('loading')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const loadProducts = useCallback(async () => {
    try {
      const { data } = await api.get('/products', { params: { limit: 100, sort: 'newest' } })
      setProducts(data.products)
      setStatus('succeeded')
    } catch (requestError) {
      setStatus('failed')
      setError(getErrorMessage(requestError, 'Could not load products.'))
    }
  }, [])

  useEffect(() => {
    let active = true
    api.get('/products', { params: { limit: 100, sort: 'newest' } })
      .then(({ data }) => {
        if (!active) return
        setProducts(data.products)
        setStatus('succeeded')
      })
      .catch((requestError) => {
        if (!active) return
        setStatus('failed')
        setError(getErrorMessage(requestError, 'Could not load products.'))
      })
    return () => { active = false }
  }, [])

  const startEditing = (product) => {
    setEditingId(product._id)
    setForm({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      stock: String(product.stock),
      images: (product.images || []).join('\n'),
    })
    setNotice('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category.trim(),
      stock: Number(form.stock),
      images: form.images.split(/\n|,/).map((image) => image.trim()).filter(Boolean),
    }
    try {
      if (editingId) {
        await api.patch(`/products/${editingId}`, payload)
        setNotice('Product updated.')
      } else {
        await api.post('/products', payload)
        setNotice('Product added to the collection.')
      }
      resetForm()
      await loadProducts()
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not save this product.'))
    } finally {
      setSaving(false)
    }
  }

  const archiveProduct = async (product) => {
    if (!window.confirm(`Archive “${product.name}”? It will no longer appear in the shop.`)) return
    setError('')
    setNotice('')
    try {
      await api.delete(`/products/${product._id}`)
      setNotice(`${product.name} was archived.`)
      if (editingId === product._id) resetForm()
      await loadProducts()
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Could not archive this product.'))
    }
  }

  return (
    <main className="page-width admin-page">
      <div className="page-title"><span className="eyebrow">Store management</span><h1>Product collection</h1><p>Add new finds, adjust details, and keep the shop in good shape.</p></div>
      {error && <div className="notice notice-error" role="alert">{error}</div>}
      {notice && <div className="notice notice-success" role="status">{notice}</div>}
      <div className="admin-layout">
        <section className="admin-form-panel">
          <div className="panel-heading"><span className="eyebrow">{editingId ? 'Edit listing' : 'New listing'}</span><h2>{editingId ? 'Update a product' : 'Add to the collection'}</h2></div>
          <form className="form-stack" onSubmit={handleSubmit}>
            <label className="form-field"><span>Product name</span><input required maxLength="160" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
            <label className="form-field"><span>Description</span><textarea required rows="4" maxLength="5000" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
            <div className="form-row">
              <label className="form-field"><span>Price</span><input required type="number" min="0" step="0.01" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label>
              <label className="form-field"><span>Stock</span><input required type="number" min="0" step="1" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /></label>
            </div>
            <label className="form-field"><span>Category</span><input required maxLength="80" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} /></label>
            <label className="form-field"><span>Image URLs <small>(one per line)</small></span><textarea rows="3" value={form.images} onChange={(event) => setForm({ ...form, images: event.target.value })} /></label>
            <div className="form-row admin-form-actions">
              <button className="button button-dark" type="submit" disabled={saving}>{saving ? 'Saving…' : editingId ? 'Save changes' : 'Add product'}</button>
              {editingId && <button className="button button-outline" type="button" onClick={resetForm}>Cancel edit</button>}
            </div>
          </form>
        </section>

        <section className="admin-products-panel">
          <div className="panel-heading panel-heading-row"><div><span className="eyebrow">Currently available</span><h2>In the shop <span className="count-badge">{products.length}</span></h2></div><button className="text-button" type="button" onClick={loadProducts}>Refresh ↻</button></div>
          {status === 'loading' && <PageStatus>Loading the collection…</PageStatus>}
          {status === 'failed' && <PageStatus error>{error}</PageStatus>}
          {status === 'succeeded' && products.length === 0 && <p className="admin-empty">No active products yet. Add the first one using the form.</p>}
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-row" key={product._id}>
                <ProductVisual product={product} className="admin-product-visual" />
                <div className="admin-product-copy"><strong>{product.name}</strong><span>{product.category} · {product.stock} in stock</span></div>
                <div className="admin-product-actions">
                  <button className="text-button" type="button" onClick={() => startEditing(product)}>Edit</button>
                  <button className="remove-button" type="button" onClick={() => archiveProduct(product)}>Archive</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default AdminProducts
