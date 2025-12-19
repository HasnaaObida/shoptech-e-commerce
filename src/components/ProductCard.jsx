import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import { FaHeart, FaShoppingCart } from "react-icons/fa";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.wishlist);
  const isFav = wishlist.some(item => item.id === product.id);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />

      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price} DH</p>

      <div className="product-actions">
        <button
          className="btn-add-cart"
          onClick={() => dispatch(addToCart(product))}>
           Add to Cart <FaShoppingCart/>
        </button>
        <br/>
        <button
          className={`btn-wishlist ${isFav ? 'fav' : ''}`}
          onClick={() => dispatch(toggleWishlist(product))} >
          wishlist<FaHeart/>
        </button>
      </div>
    </div>
  );
}
