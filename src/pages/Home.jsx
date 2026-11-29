 import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

function Home() {
  const { products } = useShop();

  const featuredProducts = products.slice(0, 8);

  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">

          <p className="text-amber-400 uppercase tracking-widest text-sm font-bold mb-4">
            The Boys Collection
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-2xl">
            Upgrade Your Style.
            <span className="text-amber-400">
              {" "}Define Yourself.
            </span>
          </h1>

          <p className="text-gray-300 mt-6 max-w-xl text-lg">
            Discover premium fashion and modern clothing
            at affordable prices.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 bg-amber-500 text-gray-950 px-8 py-3 rounded-lg font-bold hover:bg-amber-400 transition"
          >
            Shop Now →
          </Link>

        </div>
      </section>

      {/* Category Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-10">
          <p className="text-amber-600 font-bold uppercase tracking-widest text-sm">
            Explore
          </p>

          <h2 className="text-3xl font-extrabold mt-2">
            Shop By Category
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {["T-Shirt", "Shirt", "Polo", "Hoodie"].map((category) => (
            <Link
              key={category}
              to="/shop"
              className="bg-gray-100 rounded-xl p-8 text-center hover:bg-gray-950 hover:text-white transition"
            >
              <h3 className="text-xl font-bold">
                {category}
              </h3>

              <p className="text-sm mt-2">
                Explore Collection →
              </p>
            </Link>
          ))}

        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex justify-between items-center mb-10">

          <div>
            <p className="text-amber-600 font-bold uppercase tracking-widest text-sm">
              Our Collection
            </p>

            <h2 className="text-3xl font-extrabold mt-2">
              Featured Products
            </h2>
          </div>

          <Link
            to="/shop"
            className="font-bold text-sm hover:text-amber-600"
          >
            View All →
          </Link>

        </div>

        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        ) : (
          <p className="text-center text-gray-500 py-12">
            No products available.
          </p>
        )}

      </section>

      {/* Promotional Section */}
      <section className="bg-amber-500 py-16 px-6">

        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-950">
            Find Your Perfect Style
          </h2>

          <p className="text-gray-800 mt-4">
            Quality fashion. Affordable prices.
            Shop your favourite collection today.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-7 bg-gray-950 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-800 transition"
          >
            Explore Now
          </Link>

        </div>

      </section>

    </div>
  );
}

export default Home;