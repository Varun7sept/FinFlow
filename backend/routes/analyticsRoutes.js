import express from "express";
import { getPaymentSummary, getMethodBreakdown } from "../controllers/analyticsController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected Analytics Routes
router.get("/summary", protect, getPaymentSummary);
router.get("/methods", protect, getMethodBreakdown);

export default router;
