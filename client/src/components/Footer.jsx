import { Link } from 'react-router-dom'

const Footer = () => (
  <footer className="site-footer">
    <div className="page-width footer-content">
      <Link className="brand footer-brand" to="/">
        <span className="brand-mark">NT</span>
        <span>northstar<span className="brand-period">Trends</span></span>
      </Link>
      <p>Everyday essentials, chosen with care.</p>
      <div className="footer-links">
        <Link to="/">Shop</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/orders">Orders</Link>
      </div>
      <span className="copyright">© {new Date().getFullYear()} Northstar Market</span>
    </div>
  </footer>
)

export default Footer