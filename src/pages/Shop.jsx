 
import { useState } from "react";
import { useShop } from "../context/ShopContext";
import ProductCard from "../components/ProductCard";

function Shop() {
  const { products } = useShop();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category).filter(Boolean)
    )
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Shop Header */}
      <section className="bg-gray-950 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">

          <p className="text-amber-400 uppercase tracking-widest font-bold text-sm">
            The Boys Collection
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold mt-4">
            Explore Our Shop
          </h1>

          <p className="text-gray-300 mt-4">
            Find your style. Discover your collection.
          </p>

        </div>
      </section>

      {/* Shop Products */}
      <section className="max-w-7xl mx-auto px-6 py-14">

        {/* Search Bar */}
        <div className="mb-8">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your favourite products..."
            className="w-full md:w-96 px-5 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-amber-500"
          />

        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-10">

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded-full font-semibold transition ${
                category === item
                  ? "bg-gray-950 text-white"
                  : "bg-white border border-gray-300 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Products Heading */}
        <div className="flex justify-between items-center mb-8">

          <h2 className="text-2xl md:text-3xl font-extrabold">
            Our Collection
          </h2>

          <p className="text-gray-500 text-sm">
            {filteredProducts.length} Products Found
          </p>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

        ) : (

          <div className="bg-white rounded-xl text-center py-20">

            <h2 className="text-2xl font-bold">
              No Products Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try searching with another product name.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-6 bg-gray-950 text-white px-7 py-3 rounded-lg font-bold"
            >
              Clear Filters
            </button>

          </div>

        )}

      </section>

    </div>
  );
}

export default Shop;
