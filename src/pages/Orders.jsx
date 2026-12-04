import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
export default function Orders() {
  const { orders } = useCart();
  if (orders.length === 0) return <div className="empty-box"><h2>No Orders Yet 📦</h2><Link to="/" className="shop-btn">Shop Now</Link></div>;
  return (
    <div>
      <h2 className="page-title">My Orders</h2>
      {orders.map(o => (
        <div key={o.id} className="order-card">
          <h3>Order #{o.id}</h3><p>Date: {o.date}</p>
          {o.items.map(i => <p key={i.id}>{i.title} x {i.qty} - ${(i.price * i.qty).toFixed(2)}</p>)}
          <b>Total Paid: ${o.total.toFixed(2)}</b>
        </div>
      ))}
    </div>
  );
}