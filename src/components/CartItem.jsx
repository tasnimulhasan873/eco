import React from "react";
import { useCart } from "../context/useCart";

const CartItem = ({ item }) => {
  const { dispatch } = useCart();
  return (
    <div className="flex items-center justify-between bg-white rounded shadow p-4 mb-3">
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-contain"
        />
        <div>
          <h3 className="font-semibold">{item.name}</h3>
          <p className="text-gray-600">${item.price}</p>
          <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
        </div>
      </div>
      <button
        onClick={() => dispatch({ type: "REMOVE_FROM_CART", id: item.id })}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
