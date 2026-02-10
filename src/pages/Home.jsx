import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ProductGrid, { CategoryGrid, NewsGrid } from "../components/ProductGrid";

export default function Home() {
  const navigate = useNavigate();
  const [newArrivals, setNewArrivals] = useState([]);
  const [saleProducts, setSaleProducts] = useState([]);
  const [designerProducts, setDesignerProducts] = useState([]);
  const [mixedProducts, setMixedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Carousel slides data
  const slides = [
    {
      id: 1,
      title: "First Time?",
      description: "Unlock 10% off with code WELCOMEVC and enjoy no selling fees.",
      buttonText: "Get Started →",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04",
      gradient: "from-purple-900/95 via-purple-900/70 to-transparent",
      buttonColor: "bg-white text-purple-900 hover:bg-pink-500 hover:text-white",
      align: "left"
    },
    {
      id: 2,
      title: "Make More For Your Closet",
      description: "Buy from millions of our Designers.",
      buttonText: "Explore Designers →",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea3c8565",
      gradient: "from-pink-900/95 via-pink-900/70 to-transparent",
      buttonColor: "bg-white text-pink-900 hover:bg-purple-500 hover:text-white",
      align: "right"
    },
    {
      id: 3,
      title: "Luxury Fashion Awaits",
      description: "Discover exclusive collections from top designers worldwide.",
      buttonText: "Shop Now →",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d",
      gradient: "from-blue-900/95 via-blue-900/70 to-transparent",
      buttonColor: "bg-white text-blue-900 hover:bg-pink-500 hover:text-white",
      align: "center"
    }
  ];

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  // Manual slide navigation
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Fetch New Arrivals, Sale, Designer, and Mixed products
  useEffect(() => {
    axios
      .get("http://localhost:8000/api/products/")
      .then((res) => {
        // Filter for new arrivals category
        const arrivals = res.data.filter(
          (p) => p.category?.toLowerCase() === "new arrivals"
        );
        setNewArrivals(arrivals);
        
        // Filter for sale category
        const sales = res.data.filter(
          (p) => p.category?.toLowerCase() === "sale"
        );
        setSaleProducts(sales);
        
        // Filter for designers category
        const designers = res.data.filter(
          (p) => p.category?.toLowerCase() === "designers"
        );
        setDesignerProducts(designers);
        
        // Get one product from each of 5 different categories for Kenyan Brands
        const categories = ['women', 'men', 'bags', 'jewelry & watches', 'children'];
        const mixed = [];
        
        categories.forEach(cat => {
          const product = res.data.find(p => p.category?.toLowerCase() === cat);
          if (product) {
            mixed.push(product);
          }
        });
        
        setMixedProducts(mixed);
        
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);


  const categories = [
    {
      id: 1,
      name: "Women",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b",
    },
      {
      id: 2,
      name: "Vintage",
      image: "https://images.unsplash.com/photo-1509319117443-c7e3e1e9e0e6",
    },
      {
      id: 3,
      name: "Men",
      image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59",
    },
      {
      id: 4,
      name: "Designers",
      image: "https://images.unsplash.com/photo-1558769132-cb1aea3c8565",
    },
      {
      id: 5,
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
    <main className="mt-0">

      {/* HERO CAROUSEL */}
      <section className="max-w-7xl mx-auto px-6 py-6 mt-0">
        <div className="relative h-52 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Slides */}
          <div className="relative h-full">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-[1500ms] ease-in-out ${
                  index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              >
                {/* Background Image */}
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}></div>
                
                {/* Content */}
                <div className={`relative h-full flex flex-col justify-center px-10 max-w-xl ${
                  slide.align === 'right' ? 'ml-auto text-right items-end' : 
                  slide.align === 'center' ? 'mx-auto text-center items-center' : 
                  'text-left items-start'
                }`}>
                  <h1 
                    className="text-4xl font-light mb-2 text-white leading-tight"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {slide.title}
                  </h1>
                  <p className="text-white/90 text-sm mb-4 leading-relaxed">
                    {slide.description}
                  </p>
                  <button className={`${slide.buttonColor} px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 w-fit shadow-lg hover:shadow-xl transform hover:-translate-y-0.5`}>
                    {slide.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-1.5 rounded-full transition-all duration-300 z-10 hover:scale-110"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-1.5 rounded-full transition-all duration-300 z-10 hover:scale-110"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ease-in-out ${
                  index === currentSlide 
                    ? 'bg-white w-8' 
                    : 'bg-white/50 hover:bg-white/75 w-1.5'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Now Trending - Shows New Arrivals */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-center text-gray-600">Loading new arrivals...</p>
        </div>
      ) : (
        <ProductGrid
          category="Now Trending"
          products={newArrivals}
          viewAllLink="/category/new-arrivals"
        />
      )}
      
      {/* Sales & Deals - Shows Sale Products */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-center text-gray-600">Loading sale products...</p>
        </div>
      ) : (
        <ProductGrid
          category="Sales & Deals"
          products={saleProducts}
          viewAllLink="/category/sale"
        />
      )}
      <CategoryGrid
        category={categories}
        
      />  
      
      {/* Designers - Shows Designer Products */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-center text-gray-600">Loading designer products...</p>
        </div>
      ) : (
        <ProductGrid
          category="Designers"
          products={designerProducts}
          viewAllLink="/category/designers"
        />
      )}
      
      {/* Kenyan Brands - Shows Mixed Products from Different Categories */}
      {loading ? (
        <div className="max-w-7xl mx-auto px-6 py-10">
          <p className="text-center text-gray-600">Loading products...</p>
        </div>
      ) : (
        <ProductGrid
          category="Kenyan Brands"
          products={mixedProducts}
          viewAllLink="/"
        />
      )}
      
      <NewsGrid 
        news={news}
      /> 
      <div className="w-full">
  <div className="flex w-full h-48 bg-gradient-to-r from-purple-900 via-purple-800 to-pink-900 mx-4 my-8 rounded-lg shadow-lg overflow-hidden">

    {/* Image */}
    <div className="w-1/3 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1549298916-b41d501d3772"
        alt="Fashion model"
        className="w-full h-full object-cover"
      />
    </div>

    {/* Text */}
    <div className="w-2/3 pl-3 flex flex-col justify-center text-white">
      <h2 className="text-2xl font-bold mb-2">
        Modern Fashion
      </h2>

      <p className="text-purple-100 text-sm mb-3 leading-relaxed">
        Carefully curated designs inspired by modern street style and luxury
        fashion — crafted for everyday confidence.
      </p>

      <button className="bg-white text-purple-900 px-4 py-2 text-sm font-semibold w-fit hover:bg-purple-100 transition-colors rounded-md">
        Shop Collection
      </button>
    </div>

  </div>
</div>


</main>
  );
}
