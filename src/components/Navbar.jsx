 import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { favorites, cartCount } = useShop();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Shop", path: "/shop" },
    { name: "Add Product", path: "/add-product" },
    { name: "About", path: "/about" },
  ];

  const linkStyle = ({ isActive }) =>
    `font-semibold transition ${
      isActive
        ? "text-amber-500"
        : "text-gray-700 hover:text-amber-500"
    }`;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="text-xl md:text-2xl font-extrabold text-gray-900"
          >
            THE BOYS
            <span className="text-amber-500"> COLLECTION.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={linkStyle}>
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            {/* Favorites */}
            <Link
              to="/favorites"
              className="relative text-gray-900 hover:text-amber-500 transition"
              aria-label="Favorites"
            >
              <span className="text-2xl">♡</span>
              <span className="absolute -top-2 -right-3 bg-amber-400 text-black text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                {favorites.length}
              </span>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative text-gray-900 hover:text-amber-500 transition"
              aria-label="Shopping Cart"
            >
              <span className="text-xl">🛒</span>
              <span className="absolute -top-2 -right-3 bg-amber-400 text-black text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                {cartCount}
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-2xl text-gray-900"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="lg:hidden flex flex-col gap-5 pt-6 pb-3 border-t mt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={linkStyle}
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to="/favorites"
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700 hover:text-amber-500"
            >
              My Favorites ({favorites.length})
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700 hover:text-amber-500"
            >
              Shopping Cart ({cartCount})
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;