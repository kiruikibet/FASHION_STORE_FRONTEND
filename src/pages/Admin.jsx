import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const CATEGORIES = [  
    "New Arrivals",
    "Designers",
    "Women",
    "Men",
    "Children",
    "Bags",
    "Jewelry & Watches",
    "Vintage",
    "Sale",];

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });

  const token = localStorage.getItem("token");

  // Check if user is logged in and is admin
  useEffect(() => {
    const userRole = localStorage.getItem("role");
    if (!token || userRole !== "admin") {
      navigate("/signin");
    }
  }, [token, navigate]);

  // ================= FETCH PRODUCTS =================
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/products/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
        localStorage.clear();
        setTimeout(() => navigate("/signin"), 2000);
      } else {
        setError("Failed to load products");
      }
    }
  };

  useEffect(() => {
    if (token) {
      fetchProducts();
    }
  }, [token, navigate]);

  // ================= IMAGE HANDLER (URL or Small File) =================
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Astra DB has 8KB limit on string fields
    // Base64 images are too large, so we'll show a warning
    setError("⚠️ File uploads create large base64 strings that exceed Astra DB's 8KB limit. Please use an image URL instead (paste in the Image URL field below).");
    
    // Still create preview for user
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
      // Don't store in form - it will fail
    };
    reader.readAsDataURL(file);
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setForm({ ...form, image: url });
    if (url) {
      setPreview(url);
      setError(""); // Clear any previous errors
    }
  };

  // ================= ADD PRODUCT =================
  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.image) {
      setError("Please select an image");
      return;
    }

    const productData = {
      name: form.name,
      category: form.category,
      price: parseFloat(form.price),
      description: form.description,
      image: form.image, // base64 string
    };

    console.log("Submitting product:", {
      name: productData.name,
      category: productData.category,
      price: productData.price,
      imageSize: productData.image.length
    });

    try {
      setError(""); // Clear previous errors
      
      const res = await axios.post(
        "http://localhost:8000/api/products/create/",
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          timeout: 30000, // 30 second timeout for large images
        }
      );

      console.log("Product created successfully:", res.data);

      setProducts([res.data, ...products]);
      setForm({ name: "", category: "", price: "", description: "", image: "" });
      setPreview(null);
      setError("");
      setSuccess(`✅ "${res.data.name}" added successfully! Check the "${res.data.category}" category.`);
      
      // Refetch all products from database to ensure sync
      setTimeout(() => fetchProducts(), 500);
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(""), 5000);
    } catch (err) {
      console.error("Error adding product:", err);
      
      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
        localStorage.clear();
        setTimeout(() => navigate("/signin"), 2000);
      } else if (err.code === 'ECONNABORTED' || err.message.includes('timeout')) {
        setError("Request timeout. Image might be too large. Try a smaller image or use an image URL instead.");
      } else if (err.response?.data?.detail) {
        setError(err.response.data.detail);
      } else if (err.message) {
        setError(`Failed to add product: ${err.message}`);
      } else {
        setError("Failed to add product. Please try again.");
      }
    }
  };

  // ================= REMOVE PRODUCT =================
  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/products/${id}/delete/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
      setError("");
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
        localStorage.clear();
        setTimeout(() => navigate("/signin"), 2000);
      } else {
        setError(err.response?.data?.detail || "Failed to remove product");
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6 text-purple-900">Admin Dashboard</h1>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {success && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
          {success}
        </div>
      )}

      {/* ================= ADMIN FORM ================= */}
      <form
        onSubmit={handleAdd}
        className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-12 items-end"
      >
        <input
          type="text"
          placeholder="Product name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border px-3 py-2 rounded"
          required
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border px-3 py-2 rounded"
          required
        >
          <option value="">Category</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat.toLowerCase()}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border px-3 py-2 rounded"
          required
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border px-3 py-2 rounded"
          rows="1"
        />

        {/* IMAGE URL INPUT - REQUIRED */}
        <input
          type="url"
          placeholder="Image URL (e.g., https://...)"
          value={form.image || ''}
          onChange={handleImageUrlChange}
          className="border px-3 py-2 rounded col-span-2"
          required
        />

        {/* IMAGE PREVIEW */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="h-14 w-14 object-cover rounded border"
            onError={() => setPreview(null)}
          />
        )}

        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-md hover:from-purple-600 hover:to-pink-600 transition"
        >
          Add Product
        </button>
      </form>

      {/* ================= PRODUCTS GRID ================= */}
      <h2 className="text-xl font-semibold mb-4 text-purple-900">Products</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg overflow-hidden hover:shadow-md transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-48 w-full object-cover"
            />

            <div className="p-3">
              <h3 className="text-sm font-medium truncate">
                {product.name}
              </h3>

              <p className="text-xs text-gray-500">
                {product.category}
              </p>

              <div className="flex items-center justify-between mt-2">
                <span className="font-semibold">
                  ${product.price}
                </span>

                <button
                  onClick={() => handleRemove(product.id)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  ✖ Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
