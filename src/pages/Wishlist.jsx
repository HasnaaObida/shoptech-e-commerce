import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import { FaHeart, FaShoppingCart } from "react-icons/fa";

export default function Wishlist() {
  const wishlist = useSelector(state => state.wishlist);
  const dispatch = useDispatch();

  return (
    <>
      <div className="title-wrapper">
        <span className="line"></span>
        <h1>Wishlist <FaHeart /></h1>
        <span className="line"></span>
      </div>

      <div className="catalogue-grid">
        {wishlist.length === 0 ? (
          <p>Your wishlist is empty 💔</p>
        ) : (
          wishlist.map(product => (
            <div key={product.id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />

              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">{product.price} DH</p>

              <div className="product-actions">
                <button
                  className="btn-add-cart"
                  onClick={() => dispatch(addToCart(product))}
                >
                  <FaShoppingCart /> Add to Cart
                </button>

                <button
                  className="btn-wishlist"
                  onClick={() => dispatch(toggleWishlist(product))}
                >
                  <FaHeart /> Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
