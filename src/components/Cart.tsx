import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { CartItem } from "../redux/cartReducer";


interface RootState {
  cart: CartItem[];
}

export default function Cart() {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Gio hang</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Chua co san pham</p>
      ) : (
        <ul className="space-y-3">
          {cart.map((item) => (
            <li
              key={item.id}
              className="border rounded-lg p-3 flex justify-between items-center"
            >
              <div>
                <h4 className="font-medium">{item.name}</h4>
                <p className="text-sm text-gray-600">
                  Gia: {item.price} VND | SL: {item.quantity}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    dispatch({ type: "DECREASE_QUANTITY", payload: item.id })
                  }
                  className="px-2 py-1 border rounded"
                >
                  -
                </button>
                <button
                  onClick={() =>
                    dispatch({ type: "INCREASE_QUANTITY", payload: item.id })
                  }
                  className="px-2 py-1 border rounded"
                >
                  +
                </button>
                <button
                  onClick={() =>
                    dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
                  }
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Xoa
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
