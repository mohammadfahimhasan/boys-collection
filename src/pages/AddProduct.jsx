 import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useShop } from "../context/ShopContext";

function AddProduct() {
  const { addProduct } = useShop();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("T-Shirt");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [sizes, setSizes] = useState(["M", "L", "XL"]);
  const [errors, setErrors] = useState({});

  const handleSizeChange = (size, checked) => {
    setSizes((prev) =>
      checked ? [...prev, size] : prev.filter((item) => item !== size)
    );
  };

  const isValidUrl = (value) => {
    try {
      new URL(value);
      return true;
    } catch {
      return false;
    }
  };

  const validate = () => {
    const newErrors = {};

    if (name.trim().length < 3)
      newErrors.name = "Product name must be at least 3 characters.";

    if (!price || Number(price) <= 0)
      newErrors.price = "Price must be greater than zero.";

    if (!image.trim()) newErrors.image = "Image URL is required.";
    else if (!isValidUrl(image.trim()))
      newErrors.image = "Enter a valid URL (https://...).";

    if (sizes.length === 0)
      newErrors.sizes = "Please select at least one size.";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    addProduct({
      name: name.trim(),
      category,
      price: Number(price),
      image: image.trim(),
      size: sizes,
    });

    navigate("/shop");
  };

  return (
    <div className="min-h-screen bg-gray-50 py-14 px-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-amber-600 font-bold uppercase tracking-widest text-sm">
            The Boys Collection
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold mt-3">
            Add New Product
          </h1>

          <p className="text-gray-500 mt-3">
            Add a new product to your fashion collection.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white rounded-2xl shadow-md p-7 md:p-10 space-y-6"
        >
          {/* Product Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
            />
            {errors.name && (
              <p className="text-red-600 text-sm">{errors.name}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Product Category *</Label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-9 border border-input rounded-md px-3 bg-transparent text-sm outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="T-Shirt">T-Shirt</option>
              <option value="Shirt">Shirt</option>
              <option value="Hoodie">Hoodie</option>
              <option value="Polo">Polo</option>
              <option value="Jacket">Jacket</option>
            </select>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="price">Price (BDT) *</Label>
            <Input
              id="price"
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price in BDT"
            />
            {errors.price && (
              <p className="text-red-600 text-sm">{errors.price}</p>
            )}
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label htmlFor="image">Product Image URL *</Label>
            <Input
              id="image"
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
            {errors.image && (
              <p className="text-red-600 text-sm">{errors.image}</p>
            )}

            {image && (
              <img
                src={image}
                alt="Product Preview"
                className="mt-4 w-full h-48 object-cover rounded-lg"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = "block";
                }}
              />
            )}
          </div>

          {/* Sizes */}
          <div className="space-y-3">
            <Label>Available Sizes *</Label>

            <div className="flex flex-wrap gap-5">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <label
                  key={size}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={sizes.includes(size)}
                    onChange={(e) =>
                      handleSizeChange(size, e.target.checked)
                    }
                    className="w-4 h-4 accent-amber-500"
                  />
                  <span className="font-medium">{size}</span>
                </label>
              ))}
            </div>

            {errors.sizes && (
              <p className="text-red-600 text-sm">{errors.sizes}</p>
            )}
          </div>

          {/* Submit */}
          <Button type="submit" size="lg" className="w-full">
            Add Product
          </Button>

          <Link
            to="/shop"
            className="block text-center text-gray-500 font-semibold hover:text-amber-600"
          >
            Cancel and Back to Shop
          </Link>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;