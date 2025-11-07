import React from "react";
import Product from "../components/Product";
import "./Catalog.css";

function Catalog() {
  const products = [
    { name: "Fresh Apples", price: "$3.99 / lb" },
    { name: "Organic Bananas", price: "$1.29 / lb" },
    { name: "Whole Wheat Bread", price: "$2.49" },
    { name: "Cheddar Cheese", price: "$4.99" },
    { name: "Organic Eggs (12-pack)", price: "$5.50" },
    { name: "Strawberry Yogurt", price: "$1.75" },
    { name: "Orange Juice", price: "$3.20" },
    { name: "Tomato Soup", price: "$2.10" },
  ];

  return (
    <div className="catalog-container">
      <h2 className="catalog-title">🍎 Food Catalog</h2>
      <div className="catalog-grid">
        {products.map((item, index) => (
          <Product key={index} name={item.name} price={item.price} />
        ))}
      </div>
    </div>
  );
}

export default Catalog;


