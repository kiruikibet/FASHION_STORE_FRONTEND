// Navbar.jsx
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const { getCartCount } = useCart();

  useEffect(() => {
    // Check if user is logged in
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  const categories = [
    "New Arrivals",
    "Designers",
    "Women",
    "Men",
    "Children",
    "Bags",
    "Jewelry & Watches",
    "Vintage",
    "Sale",
  ];

  // Helper to convert label to URL-friendly path
  const toCategoryPath = (label) =>
    `/category/${label.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-")}`;

  return (
    <header className="border-b border-purple-100 bg-gradient-to-r from-purple-50 via-pink-50 to-blue-50 sticky top-0 z-50 shadow-md">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* SEARCH */}
        <div className="hidden md:flex items-center gap-3 flex-1 max-w-xs">
          <div className="relative w-full group">
            <input
              type="text"
              placeholder="Search luxury items..."
              className="w-full pl-10 pr-4 py-2 border-2 border-purple-200 rounded-full text-sm focus:outline-none focus:border-purple-400 transition-all placeholder:text-purple-300 bg-white focus:shadow-lg focus:shadow-purple-100"
            />
            <svg 
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 group-focus-within:text-purple-600 transition-colors" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* LOGO */}
        <Link to="/" className="flex items-center group absolute left-1/2 -translate-x-1/2">
          <div className="relative">
            <span 
              className="text-3xl font-bold tracking-wider bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent transition-all duration-300 group-hover:tracking-widest"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              LUXORA
            </span>
            <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></div>
          </div>
        </Link>

        {/* ACTIONS */}
        <div className="flex items-center gap-3 flex-1 justify-end">
          {user?.role === "admin" && (
            <Link 
              to="/admin" 
              className="px-4 py-1.5 text-xs font-medium tracking-wide uppercase border-2 border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white transition-all duration-300 rounded-full"
            >
              Dashboard
            </Link>
          )}

          {!user ? (
            <>
              <Link 
                to="/signin" 
                className="hidden md:block text-sm text-purple-600 hover:text-pink-500 transition-colors font-medium"
              >
                Sign In
              </Link>

              <Link 
                to="/signup" 
                className="hidden md:block px-5 py-1.5 text-xs font-medium tracking-wide uppercase bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 transition-all duration-300 rounded-full shadow-md hover:shadow-lg"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="hidden md:block text-sm text-purple-600 font-medium">
                {user.name?.split(' ')[0]}
              </span>
              <button 
                onClick={handleLogout}
                className="hidden md:block text-sm text-pink-500 hover:text-red-500 transition-colors font-medium"
              >
                Logout
              </button>
            </>
          )}

          <Link to="/cart" className="relative group" onClick={(e) => {
            if (!user) {
              e.preventDefault();
              navigate('/signin');
            }
          }}>
            <svg 
              className="w-6 h-6 text-purple-600 group-hover:text-pink-500 transition-colors" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {user && getCartCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium shadow-md">
                {getCartCount()}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* CATEGORY BAR */}
      <div className="border-t border-purple-100 bg-white/90">
        <nav className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-center gap-6 text-xs text-purple-600 overflow-x-auto uppercase tracking-wider font-medium">

          {categories.map((label) => (
            <NavLink
              key={label}
              to={toCategoryPath(label)}
              className={({ isActive }) =>
                `relative pb-1 transition-colors hover:text-pink-500 whitespace-nowrap
                 after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                 after:w-0 after:bg-gradient-to-r after:from-purple-500 after:to-pink-500 after:transition-all
                 hover:after:w-full
                 ${isActive ? "text-pink-500 after:w-full" : ""}`
              }
            >
              {label}
            </NavLink>
          ))}

        </nav>
      </div>
    </header>
  );
}
