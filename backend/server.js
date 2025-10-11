// Import required modules
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"; // Import user routes
import transactionRoutes from "./routes/transactionRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware to parse JSON data
app.use(express.json());

// Enable CORS for cross-origin requests (React ↔ Node)
app.use(cors());

// Connect to MongoDB
connectDB();

// ✅ Use User Routes first
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/payments", transactionRoutes);
app.use("/api/analytics", analyticsRoutes); // 🆕 Add this line

// Default route for testing server
app.get("/", (req, res) => {
  res.send("FinFlow API is running 🚀");
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
