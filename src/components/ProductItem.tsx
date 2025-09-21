import React from "react";

import { useDispatch } from "react-redux";
import type { Product } from "../redux/cartReducer";

interface Props {
  product: Product;
}

export default function ProductItem({ product }: Props) {
  const dispatch = useDispatch();

 
const addToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product })
  }
  return (
     <div className="border p-3 rounded shadow flex justify-between items-center">
      <span>{product.name} - ${product.price}</span>
      <button
        onClick={addToCart}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Add
      </button>
    </div>
  );
}
