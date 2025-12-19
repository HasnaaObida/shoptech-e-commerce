import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h3>ShopTech</h3>
        </div>

        <div className="footer-links">
        <Link to="/">Home</Link>
        <Link to="/catalogue">Catalogue</Link>
        <Link to="/wishlist"> Wishlist</Link>
        </div>

        <div className="footer-copy">
          © {new Date().getFullYear()} ShopTech — All rights reserved.
        </div>

      </div>
    </footer>
  );
}
