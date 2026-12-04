// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { useCart } from "../context/CartContext";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const { addToCart } = useCart();
//   useEffect(() => {
//     fetch(`https://dummyjson.com/products/${id}`).then(r => r.json()).then(d => setProduct(d));
//   }, [id]);
//   if (!product) return <h2 className="page-title">Loading...</h2>;
//   return (
//     <div className="details-wrap">
//       <div className="details-card">
//         <img src={product.thumbnail} alt={product.title} />
//         <div className="details-info">
//           <h2>{product.title}</h2>
//           <p className="details-desc">{product.description}</p>
//           <p className="details-meta">Brand: {product.brand} | Rating: {product.rating} ⭐</p>
//           <p className="price-big">${product.price}</p>
//           <button className="add-btn big-btn" onClick={() => addToCart(product)}>Add to Cart</button>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom"; // ✅ 1. Added useNavigate
// import { useCart } from "../context/CartContext";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const { addToCart } = useCart();

//   const navigate = useNavigate(); 

//   useEffect(() => {
//     fetch(`https://dummyjson.com/products/${id}`).then(r => r.json()).then(d => setProduct(d));
//   }, [id]);


//   const handleBuyNow = () => {
//     addToCart(product); 
//     navigate("/cart"); 
//   };

//   if (!product) return <h2 className="page-title">Loading...</h2>;
//   return (
//     <div className="details-wrap">
//       <div className="details-card">
//         <img src={product.thumbnail} alt={product.title} />
//         <div className="details-info">
//           <h2>{product.title}</h2>
//           <p className="details-desc">{product.description}</p>
//           <p className="details-meta">Brand: {product.brand} | Rating: {product.rating} ⭐</p>
//           <p className="price-big">${product.price}</p>
//           <button className="add-btn big-btn" onClick={() => addToCart(product)}>Add to Cart</button>
//           <button className="add-btn big-btn" onClick={handleBuyNow} style={{ background: "#ff6b00", marginLeft: "10px" }}>Buy Now</button>
//         </div>
//       </div>
//     </div>
//   );
// }











import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  const navigate = useNavigate(); 

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`).then(r => r.json()).then(d => setProduct(d));
  }, [id]);

  const handleBuyNow = () => {
    addToCart(product); 
    navigate("/cart"); 
  };

  if (!product) return <h2 className="page-title">Loading...</h2>;
  return (
    <div className="details-wrap">
      <div className="details-card">
        <img src={product.thumbnail} alt={product.title} />
        <div className="details-info">
          <h2>{product.title}</h2>
          <p className="details-desc">{product.description}</p>
          <p className="details-meta">Brand: {product.brand} | Rating: {product.rating} ⭐</p>
          <p className="price-big">${product.price}</p>

          {/* UPDATED - Both buttons in same line */}
          <div className="btn-row">
            <button className="add-btn big-btn" onClick={() => addToCart(product)}>Add to Cart</button>
            <button className="add-btn big-btn buy-now-btn" onClick={handleBuyNow}>Buy Now</button>
          </div>

        </div>
      </div>
    </div>
  );
}