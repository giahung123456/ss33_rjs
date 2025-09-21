import React from "react";
import ProductItem from "./ProductItem";
import type { Product } from "../redux/cartReducer";


const products: Product[] = [
  { id: 1, name: "San pham A", price: 100000 },
  { id: 2, name: "San pham B", price: 200000 },
  { id: 3, name: "San pham C", price: 300000 },
];

export default function ProductList() {
  return (
     <div className="space-y-3">
      <h2 className="text-xl font-bold mb-2">Danh sach san pham</h2>
      {products.map(p => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}
