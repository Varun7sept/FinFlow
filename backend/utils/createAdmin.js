import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

const createAdmin = async () => {
  const existingAdmin = await User.findOne({ email: "admin@finflow.com" });
  if (existingAdmin) {
    console.log("Admin already exists ✅");
    return;
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash("admin123", salt);

  const admin = await User.create({
    name: "System Admin",
    email: "admin@finflow.com",
    password: hashedPassword,
    role: "admin",
  });

  console.log("✅ Admin user created:", admin.email);
};

export default createAdmin;
