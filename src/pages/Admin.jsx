import { useState, useEffect } from "react";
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
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: null,
  });

  const token = localStorage.getItem("token");

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/products/", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProducts(Array.isArray(res.data) ? res.data : []);
      } catch {
        setError("Failed to load products");
      }
    };
    fetchProducts();
  }, [token]);

  // ================= IMAGE HANDLER =================
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  // ================= ADD PRODUCT =================
  const handleAdd = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("category", form.category);
    formData.append("price", form.price);
    formData.append("description", form.description);
    formData.append("image", form.image);

    try {
      const res = await axios.post(
        "http://localhost:8000/api/products/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setProducts([res.data, ...products]);
      setForm({ name: "", category: "", price: "", description: "", image: null });
      setPreview(null);
    } catch {
      setError("Failed to add product");
    }
  };

  // ================= REMOVE PRODUCT =================
  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/api/products/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((p) => p.id !== id));
    } catch {
      setError("Failed to remove product");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}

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

        {/* IMAGE FILE INPUT */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="border px-3 py-2 rounded"
          required
        />

        {/* IMAGE PREVIEW */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="h-14 w-14 object-cover rounded border"
          />
        )}

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Add Product
        </button>
      </form>

      {/* ================= PRODUCTS GRID ================= */}
      <h2 className="text-xl font-semibold mb-4">Products</h2>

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
