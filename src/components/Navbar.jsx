import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {FaShoppingCart } from "react-icons/fa";

export default function Navbar({ onCartClick }) {
  const items = useSelector(state => state.cart.items || []);
  const count = items.reduce((t, i) => t + i.quantity, 0);

  return (
    <nav className="navbar">
      <div className="logo">ShopTech</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/catalogue">Catalogue</Link>
        <Link to="/wishlist"> Wishlist</Link>

        <div className="cart-icon" onClick={onCartClick}>
         <FaShoppingCart/><span>{count}</span>
        </div>
      </div>
    </nav>
  );
}
