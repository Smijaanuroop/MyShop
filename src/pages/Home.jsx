import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Home({ search }) {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  useEffect(() => {
    fetch("https://dummyjson.com/products").then(r => r.json()).then(d => setProducts(d.products));
  }, []);
  const filtered = products.filter(p => p.title.toLowerCase().includes((search || "").toLowerCase()));
  return (
    <div>
      <h2 className="page-title">All Products</h2>
      <div className="product-grid">
        {filtered.map(p => (
          <div key={p.id} className="product-card">
            <Link to={`/product/${p.id}`}>
              <img src={p.thumbnail} alt={p.title} />
              <h3>{p.title}</h3>
            </Link>
            <p className="price">${p.price}</p>
            <button className="add-btn" onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}