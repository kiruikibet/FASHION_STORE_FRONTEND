// pages/SignUp.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function SignUp() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (!fullName.trim()) {
      setError("Please enter your full name");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      // Send signup request to backend
      const res = await axios.post("http://localhost:8000/api/auth/signup/", {
        full_name: fullName,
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

      console.log("✓ Signup successful:", user);

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Signup error:", err);
      
      // Detailed error handling
      if (err.code === "ERR_NETWORK" || err.message === "Network Error") {
        setError("Cannot connect to server. Please make sure the backend is running on http://localhost:8000");
      } else if (err.response) {
        // Server responded with error
        const status = err.response.status;
        const detail = err.response.data?.detail;
        
        if (status === 400) {
          if (detail && detail.includes("already exists")) {
            setError("An account with this email already exists. Please sign in instead.");
          } else {
            setError(detail || "Please check your information and try again");
          }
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
        setError("Sign up failed. Please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 shadow-lg rounded-lg border border-purple-100">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-purple-900">
          Create your account
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1 text-purple-900">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border-2 border-purple-200 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              required
              disabled={loading}
            />
          </div>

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
              minLength={6}
            />
            <p className="text-xs text-gray-500 mt-1">At least 6 characters</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-purple-900">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border-2 border-purple-200 px-4 py-2 rounded-md outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              required
              disabled={loading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded text-sm">
              <p className="font-semibold">Sign Up Failed</p>
              <p>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-md font-semibold hover:from-purple-600 hover:to-pink-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-gray-700">
          Already have an account?{" "}
          <Link to="/signin" className="text-purple-600 font-semibold hover:text-pink-500">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
