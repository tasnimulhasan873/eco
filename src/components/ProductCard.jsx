import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/useCart";

const ProductCard = ({ product }) => {
  const { dispatch } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", product });
    navigate("/cart");
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      <img
        src={product.image}
        alt={product.name}
        className="w-32 h-32 object-contain mb-4"
      />
      <h2 className="font-semibold text-lg mb-2">{product.name}</h2>
      <p className="text-gray-700 mb-2">${product.price}</p>
      <button
        onClick={handleAddToCart}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
