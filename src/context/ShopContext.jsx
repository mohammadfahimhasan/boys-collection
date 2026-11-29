 
import {
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import initialProducts from "../data/products";

const ShopContext = createContext();

const getStoredData = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export const ShopProvider = ({ children }) => {

  // Products State
  const [products, setProducts] = useState(() =>
    getStoredData("products", initialProducts)
  );

  // Cart State
  const [cart, setCart] = useState(() =>
    getStoredData("cart", [])
  );

  // Favorites State
  const [favorites, setFavorites] = useState(() =>
    getStoredData("favorites", [])
  );

  // Save Data to LocalStorage
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  // Add Product
  const addProduct = (product) => {
    setProducts((prev) => [
      ...prev,
      { ...product, id: Date.now() }
    ]);
  };

  // Update Product
  const updateProduct = (id, updatedProduct) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updatedProduct }
          : item
      )
    );
  };

  // Delete Product
  const deleteProduct = (id) => {
    setProducts((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setCart((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setFavorites((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  // Add To Cart
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize
      );

      if (existing) {
        return prev.map((item) =>
          item.id === product.id &&
          item.selectedSize === product.selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        { ...product, quantity: 1 }
      ];
    });
  };

  // Increase Quantity
  const increaseQuantity = (id, selectedSize) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id &&
        item.selectedSize === selectedSize
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id, selectedSize) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id &&
        item.selectedSize === selectedSize
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1)
            }
          : item
      )
    );
  };

  // Remove From Cart
  const removeFromCart = (id, selectedSize) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.id === id && item.selectedSize === selectedSize)
      )
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Toggle Favorite
  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      );

      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];
    });
  };

  // Cart Count
  const cartCount = cart.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  // Cart Total
  const cartTotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
      Number(item.quantity || 0),
    0
  );

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        favorites,
        cartCount,
        cartTotal,
        addProduct,
        updateProduct,
        deleteProduct,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        toggleFavorite
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
