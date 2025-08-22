import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    image: "/vite.svg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 99.99,
    image: "/src/assets/react.svg",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 39.99,
    image: "/vite.svg",
  },
  {
    id: 4,
    name: "VR Headset",
    price: 199.99,
    image: "/src/assets/react.svg",
  },
  {
    id: 4,
    name: "VR Headset",
    price: 199.99,
    image: "/src/assets/react.svg",
  },
  {
    id: 4,
    name: "VR Headset",
    price: 199.99,
    image: "/src/assets/react.svg",
  },
  {
    id: 4,
    name: "VR Headset",
    price: 199.99,
    image: "/src/assets/react.svg",
  },
  {
    id: 4,
    name: "VR Headset",
    price: 199.99,
    image: "/src/assets/react.svg",
  },
  {
    id: 4,
    name: "VR Headset",
    price: 199.99,
    image: "/src/assets/react.svg",
  },
];

const Home = () => {
  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
