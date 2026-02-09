// Navbar.jsx
import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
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
    <header className="border-b bg-white sticky top-0 z-50">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* SEARCH */}
        <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search by brand, item..."
            className="outline-none placeholder:text-gray-400"
          />
        </div>

        {/* LOGO */}
        <Link to="/" className="text-xl font-semibold tracking-wide">
          LUXORA
        </Link>

        {/* ACTIONS */}
        <div className="flex items-center gap-4 text-sm">
          <button className="border px-4 py-1.5 text-xs hover:bg-black hover:text-white transition">
            Sell an item
          </button>

          <Link to="/signin" className="hidden md:block hover:underline">
            Sign in
          </Link>

          <Link to="/signup" className="hidden md:block hover:underline">
            Sign up
          </Link>

          <Link to="/cart" className="text-lg">
            🛒
          </Link>
        </div>
      </div>

      {/* CATEGORY BAR */}
      <div className="border-t">
        <nav className="max-w-7xl mx-auto px-6 h-12 flex items-center gap-6 text-sm text-gray-700 overflow-x-auto">

          {categories.map((label) => (
            <NavLink
              key={label}
              to={toCategoryPath(label)}
              className={({ isActive }) =>
                `relative pb-1 transition hover:text-black
                 after:absolute after:left-0 after:-bottom-1 after:h-[2px]
                 after:w-0 after:bg-black after:transition-all
                 hover:after:w-full
                 ${isActive ? "text-black after:w-full font-semibold" : ""}`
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
