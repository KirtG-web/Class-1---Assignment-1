import React from "react";
import "./Product.css";

function Product({ name, price }) {
  return (
    <div className="product">
      {/* If you want a placeholder box instead of an image, you can add this: */}
      <div className="product-image-placeholder">🍲</div>
      <h3 className="product-name">{name}</h3>
      <p className="product-price">{price}</p>
    </div>
  );
}

export default Product;

