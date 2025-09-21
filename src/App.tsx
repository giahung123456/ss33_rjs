// src/App.tsx
import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./index.css";

export default function App() {
  return (
   <div className="grid grid-cols-2 gap-8 p-6">
      <ProductList />
      <Cart />
    </div>
  );
}
