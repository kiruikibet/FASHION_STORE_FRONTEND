import { useState } from "react";

export default function ProductCard({ product }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => setLiked(!liked);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.type}
        className="w-full h-40 object-cover"
      />

      {/* Product Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-gray-800">{product.brand}</h3>
        <p className="text-gray-500 text-sm">{product.type}</p>
        <p className="text-gray-900 font-bold">${product.price}</p>

        {/* Like Button */}
        <button
          className={`mt-auto ${
            liked ? "text-red-700" : "text-red-500"
          } hover:text-red-700`}
          onClick={toggleLike}
        >
          ♥ Like
        </button>
      </div>
    </div>
  );
}
 export function CategoryCard({ category }) {
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      {/* category Image */}
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-40 object-cover"
      />

      {/* category Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-gray-800 text-center">{category.name}</h3>
      </div>
    </div>
  );
}
 export function NewsCard({ image, title, description }) {
  return (
    <div className="rounded-xl overflow-hidden shadow-md hover:shadow-xl transition bg-white">
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">
          {title}
        </h3>

        <p className="text-sm text-gray-600 line-clamp-3">
          {description}
        </p>
      </div>
    </div>
  );
}

