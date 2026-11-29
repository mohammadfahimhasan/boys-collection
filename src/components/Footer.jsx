 
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-950 text-white mt-16">

      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <Link to="/" className="text-2xl font-extrabold">
            THE BOYS
            <span className="text-amber-500">
              {" "}COLLECTION.
            </span>
          </Link>

          <p className="text-gray-400 mt-4">
            Your Style, Your Identity.
          </p>

          <p className="text-gray-500 mt-3 text-sm leading-6">
            Style that speaks. Quality that lasts.
            Discover your perfect fashion collection.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-lg mb-5">
            Quick Links
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">

            <Link to="/" className="hover:text-amber-400 transition">
              Home
            </Link>

            <Link to="/shop" className="hover:text-amber-400 transition">
              Shop
            </Link>

            <Link to="/products" className="hover:text-amber-400 transition">
              Products
            </Link>

            <Link to="/about" className="hover:text-amber-400 transition">
              About Us
            </Link>

          </div>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="font-bold text-lg mb-5">
            Customer Service
          </h3>

          <div className="flex flex-col gap-3 text-gray-400">

            <Link to="/favorites" className="hover:text-amber-400 transition">
              My Favorites
            </Link>

            <Link to="/cart" className="hover:text-amber-400 transition">
              Shopping Cart
            </Link>

            <Link to="/checkout" className="hover:text-amber-400 transition">
              Checkout
            </Link>

            <Link to="/add-product" className="hover:text-amber-400 transition">
              Add Product
            </Link>

          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-lg mb-5">
            Contact Us
          </h3>

          <div className="text-gray-400 space-y-3">

            <p>
              THE BOYS COLLECTION
            </p>

            <p>
              Bangladesh
            </p>

            <p>
              Quality Fashion at Affordable Prices.
            </p>

          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center">

          <p className="text-gray-500 text-sm">
            © 2026 The Boys Collection. All Rights Reserved.
          </p>

          <p className="text-gray-600 text-xs mt-2">
            Designed with React & Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
