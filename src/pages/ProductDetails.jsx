import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, isLoggedIn } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/products/${id}/`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Product not found");
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!isLoggedIn()) {
      // Redirect to sign in if not logged in
      navigate('/signin');
      return;
    }
    
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-center text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20">
        <p className="text-center text-red-500">{error || "Product not found"}</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 mx-auto block bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-purple-600 hover:text-pink-500 flex items-center gap-2 font-medium"
      >
        ← Back
      </button>

      {/* Product Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left: Large Image */}
        <div className="bg-white rounded-lg overflow-hidden border border-purple-100 shadow-sm">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-auto object-contain max-h-[600px]"
          />
        </div>

        {/* Right: Product Information */}
        <div className="flex flex-col gap-6">
          
          {/* Category Badge */}
          <div>
            <span className="inline-block bg-purple-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full uppercase">
              {product.category}
            </span>
          </div>

          {/* Product Name */}
          <h1 className="text-4xl font-bold text-purple-900">
            {product.name}
          </h1>

          {/* Price */}
          <div className="text-3xl font-bold text-pink-600">
            ${product.price}
          </div>

          {/* Description */}
          <div className="border-t border-b border-purple-200 py-6">
            <h2 className="text-sm font-semibold text-purple-700 uppercase mb-2">
              Description
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {product.description || "No description available."}
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-semibold text-purple-700">
              Quantity:
            </label>
            <div className="flex items-center border-2 border-purple-300 rounded-md">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-purple-50 transition text-purple-600"
              >
                −
              </button>
              <span className="px-6 py-2 border-x-2 border-purple-300 min-w-[60px] text-center font-medium">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 hover:bg-purple-50 transition text-purple-600"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-lg font-semibold transition text-lg ${
              addedToCart
                ? "bg-green-600 text-white"
                : "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            }`}
          >
            {addedToCart ? "✓ Added to Cart!" : "Add to Cart"}
          </button>

          {/* Additional Info */}
          <div className="bg-purple-50 rounded-lg p-6 space-y-3 text-sm text-gray-700 border border-purple-100">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-purple-600">✓</span>
              <span>Free shipping on orders over $100</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-purple-600">✓</span>
              <span>30-day return policy</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-purple-600">✓</span>
              <span>Secure checkout</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
