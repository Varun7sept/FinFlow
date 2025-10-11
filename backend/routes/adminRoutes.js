import express from "express";
import { getAllTransactions, getPlatformAnalytics } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🧾 Get all transactions across all users
router.get("/transactions", protect, adminOnly, getAllTransactions);

// 📊 Get overall analytics (revenue, risk summary)
router.get("/analytics", protect, adminOnly, getPlatformAnalytics);

export default router;
