// pages/SignIn.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Call your backend login endpoint
      const res = await axios.post("http://localhost:8000/api/auth/login/", {
        email,
        password,
      });

      // Backend should return user info + token
      const user = res.data.user;
      const token = res.data.token;

      // Save to localStorage
      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);  // Store role separately
      localStorage.setItem("name", user.name);  // Store name separately

      console.log("✓ Login successful:", user);

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
      
      // Detailed error handling
      if (err.code === "ERR_NETWORK" || err.message === "Network Error") {
        setError("Cannot connect to server. Please make sure the backend is running on http://localhost:8000");
      } else if (err.response) {
        // Server responded with error
        const status = err.response.status;
        const detail = err.response.data?.detail;
        
        if (status === 401) {
          setError(detail || "Invalid email or password");
        } else if (status === 400) {
          setError(detail || "Please check your email and password");
        } else if (status === 500) {
          setError("Server error. Please try again later");
        } else {
          setError(detail || `Error: ${status}`);
        }
        
        console.error("Server response:", err.response.data);
      } else if (err.request) {
        // Request made but no response
        setError("No response from server. Is the backend running?");
      } else {
        setError("Login failed. Please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 shadow-lg rounded-lg border border-purple-100">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-purple-900">
          Sign in to Luxora
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1 text-purple-900">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-purple-200 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-purple-900">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-purple-200 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
              <p className="font-semibold">Login Failed</p>
              <p>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-md font-semibold hover:from-purple-600 hover:to-pink-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Debug info in development */}
        <div className="mt-4 p-3 bg-gray-50 rounded text-xs text-gray-600">
          <p className="font-semibold mb-1">Test Credentials:</p>
          <p>Email: admin@luxora.com</p>
          <p>Password: admin123</p>
        </div>

        <p className="text-sm text-center mt-6 text-gray-700">
          Don't have an account?{" "}
          <Link to="/signup" className="text-purple-600 font-semibold hover:text-pink-500">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
