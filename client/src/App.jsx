import { useEffect } from 'react'
import { Link, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import { clearAuth } from './redux/slices/authSlice'
import { fetchCurrentUser } from './redux/thunks/authThunks'
import AdminProducts from './pages/AdminProducts'
import Cart from './pages/Cart'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import Orders from './pages/Orders'
import ProductDetail from './pages/ProductDetail'
import Profile from './pages/Profile'
import './App.css'

const Layout = () => (
  <div className="app-shell">
    <Navbar />
    <div className="main-content"><Outlet /></div>
    <Footer />
  </div>
)

const NotFound = () => (
  <main className="page-width not-found">
    <span className="eyebrow">404 · off the map</span>
    <h1>This page wandered off.</h1>
    <p>Let’s get you back to the good stuff.</p>
    <Link className="button button-dark" to="/">Return to the shop</Link>
  </main>
)

const App = () => {
  const dispatch = useDispatch()
  const token = useSelector((state) => state.auth.token)

  useEffect(() => {
    if (token) dispatch(fetchCurrentUser())
  }, [dispatch, token])

  useEffect(() => {
    const handleExpiredSession = () => dispatch(clearAuth())
    window.addEventListener('northstar:session-expired', handleExpiredSession)
    return () => window.removeEventListener('northstar:session-expired', handleExpiredSession)
  }, [dispatch])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="login" element={<Login />} />
        <Route path="contact" element={<Contact />} />
        <Route path="orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="admin/products" element={<ProtectedRoute adminOnly><AdminProducts /></ProtectedRoute>} />
        <Route path="admin" element={<Navigate to="/admin/products" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
