import React from "react";
import "./product.css";

function ProductCard({ name, price, inStock }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p className={inStock ? "stock" : "out"}>
        {inStock ? "In Stock" : "Out of Stock"}
      </p>
    </div>
  );
}

export default function Exp31() {
  return (
    <div className="container">
      <h1>Product Card Component</h1>

      <ProductCard name="Laptop" price="55000" inStock={true} />
      <ProductCard name="Mobile Phone" price="25000" inStock={false} />
    </div>
  );
}
