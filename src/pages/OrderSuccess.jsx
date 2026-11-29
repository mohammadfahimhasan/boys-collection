
import { Link } from "react-router-dom";

function OrderSuccess() {
  const orders = JSON.parse(
    localStorage.getItem("orders") || "[]"
  );

  const latestOrder = orders[orders.length - 1];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">

      <div className="bg-white max-w-lg w-full rounded-2xl shadow-lg p-10 text-center">

        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl mx-auto">
          ✓
        </div>

        <h1 className="text-3xl font-extrabold mt-6">
          Order Successful!
        </h1>

        <p className="text-gray-500 mt-4">
          Thank you for shopping with The Boys Collection.
          Your order has been placed successfully.
        </p>

        {latestOrder && (
          <div className="bg-gray-50 rounded-xl p-5 mt-7 text-left">

            <div className="flex justify-between mb-3">
              <span className="text-gray-500">Order ID</span>
              <span className="font-bold">
                #{latestOrder.id}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-500">Customer</span>
              <span className="font-bold">
                {latestOrder.customer.name}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-500">Payment</span>
              <span className="font-bold">
                {latestOrder.customer.payment}
              </span>
            </div>

            <div className="flex justify-between border-t pt-4 mt-4">
              <span className="font-bold">Total Paid</span>
              <span className="font-extrabold text-lg">
                ৳{latestOrder.total}
              </span>
            </div>

          </div>
        )}

        <Link
          to="/shop"
          className="block bg-gray-950 text-white py-4 rounded-lg font-bold mt-7 hover:bg-amber-500 hover:text-gray-950 transition"
        >
          Continue Shopping
        </Link>

        <Link
          to="/"
          className="block mt-4 text-gray-600 font-semibold hover:text-amber-600"
        >
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default OrderSuccess;
