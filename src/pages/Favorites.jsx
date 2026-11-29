 
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

function Favorites() {
  const { favorites } = useShop();

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="bg-gray-950 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            Your Favourite Collection
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
            My Favorites
          </h1>

          <p className="text-gray-300 mt-4">
            All your favourite products in one place.
          </p>

        </div>
      </section>

      {/* Favorites Products */}
      <section className="max-w-7xl mx-auto px-6 py-14">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-2xl font-extrabold">
            Saved Products
          </h2>

          <span className="text-gray-500 text-sm">
            {favorites.length} Items
          </span>

        </div>

        {favorites.length === 0 ? (

          <div className="bg-white rounded-2xl shadow-sm text-center py-20 px-6">

            <div className="text-6xl mb-5">
              ♡
            </div>

            <h2 className="text-2xl font-bold">
              No Favorites Yet
            </h2>

            <p className="text-gray-500 mt-3">
              Save your favourite products and find them here.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-7 bg-gray-950 text-white px-8 py-3 rounded-lg font-bold hover:bg-amber-500 hover:text-gray-950 transition"
            >
              Explore Products
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {favorites.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Favorites;
