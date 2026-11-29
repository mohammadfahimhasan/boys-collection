 import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import PageContainer from "../components/PageContainer";
import { useShop } from "../context/ShopContext";

function Checkout() {
  const { cart, cartTotal, clearCart } = useShop();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    // Clear the error of a field when the user types in it
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};

    if (form.name.trim().length < 3)
      newErrors.name = "Name must be at least 3 characters.";

    if (!/^01[0-9]{9}$/.test(form.phone))
      newErrors.phone = "Enter a valid 11 digit phone number (01XXXXXXXXX).";

    if (form.address.trim().length < 10)
      newErrors.address = "Address must be at least 10 characters.";

    if (!form.city.trim()) newErrors.city = "City is required.";

    return newErrors;
  };

  const handleOrder = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    const order = {
      id: Date.now(),
      customer: form,
      items: cart,
      total: cartTotal,
      date: new Date().toLocaleString(),
    };

    const previousOrders = JSON.parse(localStorage.getItem("orders") || "[]");

    localStorage.setItem("orders", JSON.stringify([...previousOrders, order]));

    clearCart();
    navigate("/order-success");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6">
        <h2 className="text-3xl font-bold">Your Cart is Empty</h2>

        <Button asChild className="mt-6">
          <Link to="/shop">Continue Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <PageContainer title="Checkout">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Customer Information */}
        <form
          onSubmit={handleOrder}
          noValidate
          className="lg:col-span-2 bg-white rounded-2xl p-7 shadow-sm"
        >
          <h2 className="text-xl font-bold mb-6">Customer Information</h2>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
              />
              {errors.name && (
                <p className="text-red-600 text-sm">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="01XXXXXXXXX"
              />
              {errors.phone && (
                <p className="text-red-600 text-sm">{errors.phone}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Delivery Address</Label>
              <Textarea
                id="address"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter your full address"
                rows={4}
              />
              {errors.address && (
                <p className="text-red-600 text-sm">{errors.address}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter your city"
              />
              {errors.city && (
                <p className="text-red-600 text-sm">{errors.city}</p>
              )}
            </div>

            {/* Payment Method */}
            <div className="space-y-2">
              <Label>Payment Method</Label>

              <label className="flex items-center gap-3 border rounded-lg p-4 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={form.payment === "Cash on Delivery"}
                  onChange={handleChange}
                  className="accent-amber-500"
                />
                <span className="font-medium">Cash on Delivery</span>
              </label>
            </div>

            <Button type="submit" size="lg" className="w-full">
              Place Order
            </Button>

            <Link
              to="/cart"
              className="block text-center text-gray-500 font-semibold hover:text-amber-600"
            >
              ← Back to Cart
            </Link>
          </div>
        </form>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-7 shadow-sm h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}`}
                className="flex justify-between gap-3 text-sm"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-gray-500">
                    Size: {item.selectedSize} × {item.quantity}
                  </p>
                </div>
                <p className="font-bold">
                  ৳{Number(item.price) * item.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t mt-6 pt-5 flex justify-between text-xl font-extrabold">
            <span>Total</span>
            <span>৳{cartTotal}</span>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

export default Checkout;