 
import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

function Cart() {
  const {
    cart,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useShop();

  return (
    <div className="min-h-screen bg-gray-50 py-14 px-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-extrabold mb-10">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (

          <div className="bg-white rounded-2xl p-12 text-center">

            <h2 className="text-2xl font-bold">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mt-3">
              Add some products to your shopping cart.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 bg-gray-950 text-white px-8 py-3 rounded-lg font-bold"
            >
              Continue Shopping
            </Link>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-5">

              {cart.map((item) => (

                <div
                  key={`${item.id}-${item.selectedSize}`}
                  className="bg-white rounded-xl p-5 shadow-sm flex flex-col sm:flex-row gap-5"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-32 h-36 object-cover rounded-lg"
                  />

                  <div className="flex-1">

                    <h3 className="font-bold text-lg">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      Size: {item.selectedSize}
                    </p>

                    <p className="font-bold text-xl mt-3">
                      ৳{item.price}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-4 mt-4">

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id, item.selectedSize)
                        }
                        className="border rounded-lg w-9 h-9 font-bold"
                      >
                        -
                      </button>

                      <span className="font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id, item.selectedSize)
                        }
                        className="border rounded-lg w-9 h-9 font-bold"
                      >
                        +
                      </button>

                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item.id, item.selectedSize)
                      }
                      className="text-red-600 text-sm font-semibold mt-4 hover:underline"
                    >
                      Remove Item
                    </button>

                  </div>

                  <div className="font-bold text-lg">
                    ৳{Number(item.price) * item.quantity}
                  </div>

                </div>

              ))}

              <button
                onClick={clearCart}
                className="text-red-600 font-semibold hover:underline"
              >
                Clear Entire Cart
              </button>

            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-xl p-7 shadow-sm h-fit">

              <h2 className="text-xl font-extrabold mb-6">
                Order Summary
              </h2>

              <div className="flex justify-between mb-4">
                <span className="text-gray-500">
                  Total Items
                </span>

                <span className="font-bold">
                  {cartCount}
                </span>
              </div>

              <div className="flex justify-between mb-4">
                <span className="text-gray-500">
                  Subtotal
                </span>

                <span className="font-bold">
                  ৳{cartTotal}
                </span>
              </div>

              <div className="border-t pt-5 mt-5 flex justify-between text-xl font-extrabold">
                <span>Total</span>
                <span>৳{cartTotal}</span>
              </div>

              <Link
                to="/checkout"
                className="block text-center bg-gray-950 text-white py-4 rounded-lg font-bold mt-7 hover:bg-amber-500 hover:text-gray-950 transition"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/shop"
                className="block text-center mt-4 text-sm font-semibold hover:text-amber-600"
              >
                Continue Shopping
              </Link>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cart;
