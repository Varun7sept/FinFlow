import express from "express";
import { registerUser, loginUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/userModel.js"; // 🧩 Import User model

const router = express.Router();

/* -------------------------------------------------------------
   🧠 User Authentication Routes
------------------------------------------------------------- */

// Register new user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Protected route example (requires valid JWT)
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully!",
    user: req.user,
  });
});

/* -------------------------------------------------------------
   ⚙️ Temporary Route: Promote User to Admin (for Postman testing)
------------------------------------------------------------- */
// ⚠️ IMPORTANT: Remove or secure this route after your first admin is created!

router.put("/make-admin/:email", async (req, res) => {
  try {
    // Find user by email and update role
    const user = await User.findOneAndUpdate(
      { email: req.params.email },
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "❌ User not found" });
    }

    res.status(200).json({
      message: `✅ ${user.name} has been promoted to admin.`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error while promoting user",
      error: error.message,
    });
  }
});

/* -------------------------------------------------------------
   ✅ Export router
------------------------------------------------------------- */
export default router;
