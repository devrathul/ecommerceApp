import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import ProductCard from '../components/ProductCard'
import PageStatus from '../components/PageStatus'
import { fetchProducts, fetchRecommendations } from '../redux/thunks/productThunks'

const Home = () => {
  const dispatch = useDispatch()
  const { items, categories, recommendations, pagination, listStatus, error } = useSelector((state) => state.products)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('newest')
  const [page, setPage] = useState(1)
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 300)
    return () => window.clearTimeout(timer)
  }, [search])

  useEffect(() => {
    dispatch(fetchProducts({ search: debouncedSearch, category, sort, page, limit: 12 }))
  }, [dispatch, debouncedSearch, category, sort, page])

  useEffect(() => {
    dispatch(fetchRecommendations())
  }, [dispatch])

  return (
    <>
      <section className="hero page-width">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">The everyday edit · 01</span>
          <h1>Little things.<br /><em>Better days.</em></h1>
          <p>Considered essentials for the way you live, work, and unwind.</p>
          <a className="button button-dark" href="#shop">Explore the collection <span aria-hidden="true">↘</span></a>
          <div className="hero-note">
            <span className="hero-note-dot" />
            Good design should feel like second nature.
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of curated everyday objects" role="img">
          <span className="hero-sun" />
          <span className="hero-shape hero-shape-one" />
          <span className="hero-shape hero-shape-two" />
          <span className="hero-shape hero-shape-three" />
          <span className="hero-object hero-object-one">✳</span>
          <span className="hero-object hero-object-two">◌</span>
          <span className="hero-art-label">Made for<br />real life</span>
          <span className="hero-art-index">N° 001 — 025</span>
        </div>
      </section>

      <section className="trust-strip" aria-label="Our commitments">
        <div className="page-width trust-items">
          <span><b>✳</b> Thoughtfully selected</span>
          <span><b>↗</b> Straight to your door</span>
          <span><b>♡</b> Made to be used</span>
        </div>
      </section>

      {recommendations.length > 0 && (
        <section className="page-width recommendation-section">
          <div className="section-heading">
            <div><span className="eyebrow">A few good picks</span><h2>Popular right now</h2></div>
            <span className="section-aside">Chosen from our collection</span>
          </div>
          <div className="product-grid product-grid-featured">
            {recommendations.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        </section>
      )}

      <section className="shop-section page-width" id="shop">
        <div className="section-heading shop-heading">
          <div><span className="eyebrow">Find your next favourite</span><h2>The collection</h2></div>
          <span className="result-count">{pagination.total} items</span>
        </div>
        <div className="catalog-controls">
          <label className="search-field">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search the collection"
              value={search}
              onChange={(event) => { setSearch(event.target.value); setPage(1) }}
            />
          </label>
          <label className="select-field">
            <span className="sr-only">Filter by category</span>
            <select value={category} onChange={(event) => { setCategory(event.target.value); setPage(1) }}>
              <option value="">All categories</option>
              {categories.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <label className="select-field">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(event) => { setSort(event.target.value); setPage(1) }}>
              <option value="newest">Recently added</option>
              <option value="popular">Most loved</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
              <option value="name_asc">Name: A to Z</option>
            </select>
          </label>
        </div>

        {listStatus === 'loading' && items.length === 0 && <PageStatus>Finding the good stuff…</PageStatus>}
        {listStatus === 'failed' && <PageStatus error action={<button className="button button-outline" onClick={() => dispatch(fetchProducts({ search: debouncedSearch, category, sort, page, limit: 12 }))}>Try again</button>}>{error}</PageStatus>}
        {listStatus === 'succeeded' && items.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">⌕</span>
            <h3>Nothing on this shelf yet</h3>
            <p>Try a different search, or clear your filters.</p>
            <button className="text-button" type="button" onClick={() => { setSearch(''); setCategory(''); setSort('newest') }}>Clear filters</button>
          </div>
        )}
        {items.length > 0 && (
          <div className="product-grid">
            {items.map((product) => <ProductCard key={product._id} product={product} />)}
          </div>
        )}
        {pagination.pages > 1 && (
          <div className="pagination">
            <button className="button button-outline" type="button" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
            <span>Page {page} of {pagination.pages}</span>
            <button className="button button-outline" type="button" disabled={page >= pagination.pages} onClick={() => setPage((value) => value + 1)}>Next</button>
          </div>
        )}
      </section>

      <section className="about-band">
        <div className="page-width about-band-inner">
          <span className="eyebrow">A little more intentional</span>
          <p>We believe the best things aren’t complicated. Just useful, well-made, and a joy to come home to.</p>
          <Link className="text-link" to="/contact">Get to know us <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}

export default Home