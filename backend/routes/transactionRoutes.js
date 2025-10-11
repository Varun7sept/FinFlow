import express from "express";
import { createTransaction, getUserTransactions } from "../controllers/transactionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🆕 Protected routes
router.post("/create", protect, createTransaction);
router.get("/user", protect, getUserTransactions);

export default router;
