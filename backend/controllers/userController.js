import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

/* ------------------------------------------------
   REGISTER USER (Sign Up)
   - Forces role = 'user'
   - Prevents admin signup from frontend
------------------------------------------------ */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Always force role to 'user' to prevent admin signups
    const role = "user";

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user (role = user)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      message: "✅ User registered successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

/* ------------------------------------------------
   LOGIN USER or ADMIN
   - Validates credentials
   - Checks role from frontend (admin/user)
   - Blocks wrong-role logins
------------------------------------------------ */
export const loginUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // 1️⃣ Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 2️⃣ Check if role matches
    if (role === "admin" && user.role !== "admin") {
      return res.status(403).json({ message: "Access denied: not an admin" });
    }

    if (role === "user" && user.role !== "user") {
      return res.status(403).json({ message: "Access denied: not a user account" });
    }

    // 3️⃣ Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // 4️⃣ Generate JWT Token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // 5️⃣ Send response
    res.status(200).json({
      message:
        user.role === "admin"
          ? "✅ Admin login successful"
          : "✅ User login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
