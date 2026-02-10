import ProductCard, { CategoryCard, NewsCard } from "./ProductCard";


export default function ProductGrid({ category, products, viewAllLink }) {
  return (
    <section className="px-4 m-2 py-8 bg-white/50 rounded-lg">
      {/* Top row: Category title + View All link */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 
            className="text-4xl font-light text-purple-900 tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {category}
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mt-2"></div>
        </div>
        <a
          href={viewAllLink}
          className="text-purple-600 hover:text-pink-500 font-medium text-sm transition-colors uppercase tracking-wider"
        >
          View All →
        </a>
      </div>

      {/* Grid of product cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {products.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </section>
  );
}
export  function CategoryGrid({ category }) {
  return (
    <section className="px-4 m-2 py-8 bg-white/50 rounded-lg">
      {/* Top row: Category title + View All link */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 
            className="text-4xl font-light text-purple-900 tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shop By Category
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mt-2"></div>
        </div>
      </div>

      {/* Grid of product cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {category.map((category, index) => (
          <CategoryCard key={index} category={category} />
        ))}
      </div>
    </section>
  );
}
 export function NewsGrid({ news }) {
  return (
    <div className="mt-16 px-6">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 
          className="text-5xl font-light text-purple-900 tracking-wide"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Fashion News
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4"></div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {news.map((item) => (
          <NewsCard
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

