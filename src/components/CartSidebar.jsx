import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, removeFromCart } from '../features/cart/cartSlice';

export default function CartSidebar({ onClose }) {
  const items = useSelector(state => state.cart.items || []);
  const dispatch = useDispatch();
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <aside className="cart-sidebar">
  <button className="close-btn" onClick={onClose}>✖</button>
  <h2 className="cart-title">Panier</h2>

  <div className="cart-body">
    {items.length === 0 ? (
      <p className="empty-cart">Votre panier est vide</p>
    ) : (
      items.map(item => (
        <div key={item.id} className="cart-item">
          <div className="item-info">
            <img src={item.image} alt={item.name} className="item-image" />
            <div>
              <h4 className="item-name">{item.name}</h4>
              <p className="item-price">{item.price} DH</p>
            </div>
          </div>

          <div className="item-actions">
            <button onClick={() => dispatch(decrement(item.id))} className="btn-qty">-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increment(item.id))} className="btn-qty">+</button>
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="btn-remove"
            >
              Supprimer
            </button>
          </div>
        </div>
      ))
    )}
  </div>

  <h3 className="cart-total">Total : {total.toFixed(2)} DH</h3>
</aside>

  );
}
