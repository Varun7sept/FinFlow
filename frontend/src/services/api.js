import axios from "axios";

// ✅ Dynamically choose API base URL
const api = axios.create({
  baseURL:
    import.meta.env.MODE === "development"
      ? "http://localhost:5000/api" // local backend during dev
      : "https://finflow-backend.onrender.com/api", // 🌐 Render backend URL
});

// ✅ Automatically attach token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
