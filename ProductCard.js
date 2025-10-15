import React from "react";

function ProductCard() {
  return (
    <div style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", margin: "10px", width: "200px", textAlign: "center" }}>
      <img src="https://via.placeholder.com/150" alt="Producto" />
      <h3>Producto Ejemplo</h3>
      <p>$99.99</p>
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;
