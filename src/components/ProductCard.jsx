import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);
  const navigate = useNavigate();
  const { addToCart, isLoggedIn } = useCart();

  const toggleLike = () => setLiked(!liked);

  const handleAddToCart = () => {
    if (!isLoggedIn()) {
      // Redirect to sign in if not logged in
      navigate('/signin');
      return;
    }
    
    const success = addToCart(product);
    if (success) {
      alert(`${product.name} added to cart!`);
    }
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition">
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover cursor-pointer"
          onClick={handleViewDetails}
        />
        
        {/* Like Button */}
        <button
          className={`absolute top-2 right-2 ${
            liked ? "text-red-600" : "text-gray-400"
          } hover:text-red-600 text-2xl bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md`}
          onClick={toggleLike}
        >
          {liked ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Product Info */}
      <div className="p-3 flex flex-col gap-1 flex-1">
        <h3 className="font-semibold text-gray-800 text-sm line-clamp-1 cursor-pointer hover:underline" onClick={handleViewDetails}>
          {product.name}
        </h3>
        <p className="text-gray-500 text-xs line-clamp-1">{product.description}</p>
        <p className="text-gray-900 font-bold text-base mt-1">${product.price}</p>

        {/* Action Buttons - Compact */}
        <div className="mt-2 flex gap-1">
          <button
            onClick={handleViewDetails}
            className="flex-1 border border-gray-300 text-gray-700 py-1.5 px-2 rounded text-xs font-medium hover:bg-gray-50 transition"
          >
            Details
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-black text-white py-1.5 px-2 rounded text-xs font-medium hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
 export function CategoryCard({ category }) {
  const navigate = useNavigate();
  
  const handleClick = () => {
    // Convert category name to URL-friendly format (e.g., "Jewelry & Watches" -> "jewelry-watches")
    const categoryPath = category.name.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-');
    navigate(`/category/${categoryPath}`);
  };
  
  return (
    <div 
      onClick={handleClick}
      className="relative rounded-xl overflow-hidden cursor-pointer group h-64 shadow-lg hover:shadow-2xl transition-all duration-500"
    >
      {/* Background Image */}
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-purple-900/50 to-transparent group-hover:from-pink-900/90 group-hover:via-pink-900/50 transition-all duration-500"></div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
        <h3 
          className="text-3xl font-light text-white text-center mb-2 transform group-hover:scale-110 transition-transform duration-300"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {category.name}
        </h3>
        
        {/* Decorative Line */}
        <div className="w-12 h-0.5 bg-white mb-3 group-hover:w-20 transition-all duration-300"></div>
        
        {/* Shop Now Button */}
        <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white/30 border border-white text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-purple-900">
          Shop Now
        </button>
      </div>
      
      {/* Corner Accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-pink-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
}
 export function NewsCard({ image, title, description }) {
  return (
    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition bg-white/80 backdrop-blur-sm border border-purple-100 group">
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 
          className="text-2xl font-light text-purple-900 mb-3 leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {title}
        </h3>

        <p 
          className="text-sm text-gray-600 line-clamp-3 leading-relaxed font-light"
        >
          {description}
        </p>
        
        <button 
          className="mt-4 text-purple-600 hover:text-pink-500 font-medium text-sm transition-colors"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Read More →
        </button>
      </div>
    </div>
  );
}

