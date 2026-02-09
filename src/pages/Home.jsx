import ProductGrid, { CategoryGrid, NewsGrid } from "../components/ProductGrid";
export default function Home() {
     const mensShirts = [
    { image: "https://via.placeholder.com/150", brand: "Brand A", type: "Casual Shirt", price: 49.99 },
    { image: "https://via.placeholder.com/150", brand: "Brand B", type: "Formal Shirt", price: 59.99 },
    { image: "https://via.placeholder.com/150", brand: "Brand C", type: "T-Shirt", price: 29.99 },
    { image: "https://via.placeholder.com/150", brand: "Brand D", type: "Linen Shirt", price: 69.99 },
    { image: "https://via.placeholder.com/150", brand: "Brand E", type: "Denim Shirt", price: 39.99 },
  ];

  const womensDresses = [
    { image: "https://via.placeholder.com/150", brand: "Brand X", type: "Evening Dress", price: 79.99 },
    { image: "https://via.placeholder.com/150", brand: "Brand Y", type: "Casual Dress", price: 59.99 },
    { image: "https://via.placeholder.com/150", brand: "Brand Z", type: "Summer Dress", price: 49.99 },
  ];
  const categories = [
     {
      id: 1,
      name: "Shoes",
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    },
    {
      id: 2,
      name: "Bags",
      image: "https://images.unsplash.com/photo-1593032465171-b09b4b8d6b45",
    },
    ];
    const news = [
    {
      id: 1,
      title: "New Season Collection",
      description:
        "Discover the latest trends inspired by top designers around the world.",
      image: "https://images.unsplash.com/photo-1520974735194-6c8b6cfa5d9c",
    },
    {
      id: 2,
      title: "Street Style Icons",
      description:
        "How modern street fashion is redefining luxury and everyday wear.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    },
        {
      id: 3,
      title: "Designer Spotlight",
      description:
        "A closer look at emerging designers making waves in the fashion industry.",
      image: "https://images.unsplash.com/photo-1520975661595-6453be3f7070",
    },
    {
      id: 4,
      title: "Runway to Reality",
      description:
        "How runway trends translate into wearable everyday outfits.",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    },
    ];
  return (
    <main className="bg-white mt-0">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row items-center gap-10 mt-0">
        <div className="flex-1 bg-gray-100 p-4 mt-0">
          <h1 className="font-libertinus text-5xl font-light mb-4">First Time?</h1>
          <p className="text-gray-600 mb-6">
            First Time? Unlock 10% off with code <span className="font-semibold">WELCOMEVC</span> and enjoy no selling fees.
          </p>
          <button className="border px-6 py-3 uppercase text-sm hover:bg-black hover:text-white transition">
            Get Started →
          </button>
        </div>

      </section>
      <ProductGrid
        category="Now Trending"
        products={mensShirts}
        viewAllLink="/category/mens-shirts"
      />
       <ProductGrid
        category="Sales & Deals"
        products={womensDresses}
        viewAllLink="/category/womens-dresses"
      />
      <CategoryGrid
        category={categories}
        
      />  
      <ProductGrid
        category="Designers"
        products={mensShirts}
        viewAllLink="/category/womens-dresses"
      />
      <section className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row items-center gap-10 mt-0">
        <div className="flex-1 bg-gray-100 p-4 mt-0">
          <h1 className="font-libertinus text-5xl font-light mb-4">Make More For Your Closet</h1>
          <p className="text-gray-600 mb-6">
            Buy From million of our Deigners.
          </p>
          <button className="border px-6 py-3 uppercase text-sm hover:bg-black hover:text-white transition">
            Designers →
          </button>
        </div>

      </section>
      
       <ProductGrid
        category="Kenyan Brands"
        products={mensShirts}
        viewAllLink="/category/womens-dresses"
      />
      <NewsGrid 
        news={news}
      /> 
      <div className="w-full">
  <div className="flex w-full h-48 bg-black mx-4 my-8">

    {/* Image */}
    <div className="w-1/3 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1549298916-b41d501d3772"
        alt="Fashion model"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Text */}
    <div className="w-2/3 pl-3 flex flex-col justify-center">
      <h2 className="text-2xl font-bold mb-2">
        Modern Fashion
      </h2>

      <p className="text-gray-300 text-sm mb-3 leading-relaxed">
        Carefully curated designs inspired by modern street style and luxury
        fashion — crafted for everyday confidence.
      </p>

      <button className="bg-white text-black px-4 py-2 text-sm font-semibold w-fit">
        Shop Collection
      </button>
    </div>

  </div>
</div>


</main>
  );
}
