import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { CartProvider, useCart } from "./context/CartContext";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import "./App.css";

function Navbar({ search, setSearch }) {
  const { totalQty } = useCart();
  return (
    <nav className="navbar">
      <Link to="/" className="logo">MyShop 🛍️</Link>
      <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
      <Link to="/orders" className="nav-link">Orders 📦</Link>
      <Link to="/cart" className="nav-link">Cart ({totalQty}) 🛒</Link>
    </nav>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  return (
    <CartProvider>
      <BrowserRouter>
        <Navbar search={search} setSearch={setSearch} />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home search={search} />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}