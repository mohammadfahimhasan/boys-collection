 import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useShop } from "../context/ShopContext";

function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart } = useShop();

  const product = products.find((item) => String(item.id) === id);

  const [size, setSize] = useState(product?.size?.[0] || "M");

  // পেজের title বদলায়
  useEffect(() => {
    if (product) {
      document.title = `${product.name} | The Boys Collection`;
    }

    return () => {
      document.title = "The Boys Collection";
    };
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold">Product Not Found</h2>

        <Button asChild className="mt-5">
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    );
  }

  const sizes = product.size?.length ? product.size : ["M"];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <Link to="/shop" className="text-gray-500 hover:text-amber-600">
        ← Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
        {/* Product Image */}
        <div className="bg-gray-100 rounded-2xl overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[450px] object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">
          <p className="text-amber-600 uppercase tracking-widest font-bold text-sm">
            {product.category}
          </p>

          <h1 className="text-4xl font-extrabold mt-3">{product.name}</h1>

          <p className="text-3xl font-bold mt-6">৳{product.price}</p>

          <p className="text-gray-500 mt-6 leading-7">
            Discover quality and comfort with this product from The Boys
            Collection.
          </p>

          {/* Size Selection */}
          <div className="mt-8">
            <h3 className="font-bold mb-3">Select Size</h3>

            <div className="flex gap-3 flex-wrap">
              {sizes.map((item) => (
                <Button
                  key={item}
                  type="button"
                  variant={size === item ? "default" : "outline"}
                  onClick={() => setSize(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
          </div>

          {/* Add To Cart */}
          <Button
            size="lg"
            className="mt-8"
            onClick={() => addToCart({ ...product, selectedSize: size })}
          >
            Add To Cart
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;