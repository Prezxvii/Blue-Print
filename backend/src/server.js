import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Routes
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/auth.js"; // New auth routes

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes); // Signup / Login
app.use("/api/users", userRoutes); // User-related endpoints

// Test route
app.get("/", (req, res) => res.send("🚀 Blueprint Backend Running!"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
