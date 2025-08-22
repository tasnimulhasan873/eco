import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/useCart";

const Navbar = () => {
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">
        E-Shop
      </Link>
      <div className="flex gap-6 items-center">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/cart" className="relative hover:underline">
          Cart
          {cartCount > 0 && (
            <span className="ml-1 bg-red-500 text-xs rounded-full px-2 py-0.5">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
