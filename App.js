import React from "react";
import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div>
      <Header />
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", marginTop: "20px" }}>
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </div>
  );
}

export default App;
