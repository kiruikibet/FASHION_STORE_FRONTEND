import ProductCard, { CategoryCard, NewsCard } from "./ProductCard";


export default function ProductGrid({ category, products, viewAllLink }) {
  return (
    <section className="px-4 m-2 py-8 bg-gray-100">
      {/* Top row: Category title + View All link */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">{category}</h2>
        <a
          href={viewAllLink}
          className="text-blue-500 font-semibold hover:underline"
        >
          View All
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
    <section className="px-4 m-2 py-8 bg-gray-100">
      {/* Top row: Category title + View All link */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Shop By Category</h2>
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
      <div className="mb-6">
        <h2 className="text-2xl font-bold">News</h2>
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

