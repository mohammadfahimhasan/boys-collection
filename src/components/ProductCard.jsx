 import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { useShop } from "../context/ShopContext";

function ProductCard({ product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();

  const [size, setSize] = useState(product.size?.[0] || "M");

  const isFavorite = favorites.some((item) => item.id === product.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300">
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gray-100">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
          />
        </Link>

        <span className="absolute top-3 left-3 bg-gray-950 text-white text-xs font-bold px-3 py-1 rounded-full">
          NEW
        </span>

        <button
          onClick={() => toggleFavorite(product)}
          className="absolute top-3 right-3 bg-white w-10 h-10 rounded-full shadow flex items-center justify-center text-xl hover:bg-gray-950 hover:text-white transition"
          aria-label="Toggle favorite"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      {/* Product Information */}
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-gray-500">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-lg mt-2 hover:text-amber-600 transition">
            {product.name}
          </h3>
        </Link>

        <p className="text-xl font-extrabold mt-3 text-gray-950">
          ৳{product.price}
        </p>

        {/* Size Selection */}
        <p className="text-sm font-semibold mt-4 mb-2">Select Size</p>

        <div className="flex gap-2 flex-wrap">
          {(product.size?.length ? product.size : ["M"]).map((s) => (
            <Button
              key={s}
              type="button"
              size="sm"
              variant={size === s ? "default" : "outline"}
              onClick={() => setSize(s)}
            >
              {s}
            </Button>
          ))}
        </div>

        {/* Add to Cart */}
        <Button
          className="w-full mt-5"
          onClick={() => addToCart({ ...product, selectedSize: size })}
        >
          Add to Cart
        </Button>

        {/* View Details */}
        <Button asChild variant="outline" className="w-full mt-2">
          <Link to={`/product/${product.id}`}>View Details</Link>
        </Button>
      </div>
    </div>
  );
}

export default ProductCard;