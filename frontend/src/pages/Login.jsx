import { useState } from "react";
import api from "../services/api";

export default function Login({ role, onLoginSuccess, onSignupNavigate, onBack }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
     const res = await api.post("/users/login", { ...form, role });

      const { token, user } = res.data;

      // Save login info
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      onLoginSuccess(user);
    } catch (err) {
      setError("❌ Invalid email or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <button
          onClick={onBack}
          className="text-sm text-gray-500 hover:underline mb-4"
        >
          ← Back
        </button>

        <h2 className="text-2xl font-semibold text-center text-blue-700 mb-2">
          {role === "admin" ? "Admin Login" : "User Login"}
        </h2>

        <p className="text-center text-sm text-gray-500 mb-6">
          {role === "admin"
            ? "Admins are created from backend only."
            : "Log in with your registered user account."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full border rounded-md p-2 focus:ring-2 focus:ring-blue-400"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            {role === "admin" ? "Login as Admin" : "Login"}
          </button>
        </form>

        {error && (
          <p className="text-center text-sm mt-4 text-red-500">{error}</p>
        )}

        {/* Show signup option only for user */}
        {role === "user" && (
          <p className="text-center text-sm mt-4 text-gray-600">
            Don’t have an account?{" "}
            <button
              onClick={onSignupNavigate}
              className="text-blue-600 hover:underline"
            >
              Sign Up
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
