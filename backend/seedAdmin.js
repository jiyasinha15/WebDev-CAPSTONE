import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import connectDB from "./config/db.js";

try {
  await connectDB();
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env");
  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = "admin";
    await existing.save();
    console.log("Existing account promoted to admin:", email);
  } else {
    await User.create({ name: process.env.ADMIN_NAME || "Admin", email, password: await bcrypt.hash(password, 10), role: "admin" });
    console.log("Admin account created:", email);
  }
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }