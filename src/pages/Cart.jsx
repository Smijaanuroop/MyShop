import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQty, totalPrice, placeOrder } = useCart();
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [placedTotal, setPlacedTotal] = useState(0);

  const navigate = useNavigate(); 

  const handleCheckout = () => { setPlacedTotal(totalPrice); setIsOrderPlaced(true); placeOrder(); };


  const handleClose = () => {
    setIsOrderPlaced(false); 
    navigate("/"); 
  };

  if (cart.length === 0 && !isOrderPlaced) return (
    <div className="empty-box"><h2>Your cart is empty 🛒</h2><Link to="/" className="shop-btn">Shop Now</Link></div>
  );

  return (
    <div className="cart-page">
      <h2 className="page-title">Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.thumbnail} alt={item.title} />
          <div className="cart-info"><h3>{item.title}</h3><p>${item.price}</p></div>
          <div className="qty-box">
            <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button><span>{item.qty}</span><button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
          </div>
          <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h2 className="total-text">Total: ${totalPrice.toFixed(2)}</h2>
      <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>

      {isOrderPlaced && (
        <div className="modal-overlay" onClick={() => setIsOrderPlaced(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <h2>Order Placed 🎉</h2>
            <p>Total Paid: <b>${placedTotal.toFixed(2)}</b></p>
            <Link to="/orders" className="modal-green" onClick={() => setIsOrderPlaced(false)}>View My Orders 📦</Link>
            <Link to="/" className="modal-orange" onClick={() => setIsOrderPlaced(false)}>Continue Shopping</Link>
            <button className="modal-close" onClick={handleClose}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}