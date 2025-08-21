const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

// Import routes
const adminRoutes = require("./routes/adminRoutes");
const employeeRoutes = require("./routes/employeeRoutes");

// ================== App Initialization ==================
const app = express();

// ================== Middleware ==================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ================== Routes ==================
app.use("/api/admin", adminRoutes);
app.use("/api/employees", employeeRoutes);

// ================== Fallback ==================
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// ================== Server & DB ==================
const PORT = process.env.PORT || 5000;

// Use ONLY environment variable for MongoDB (no localhost fallback in Render)
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error(
    "❌ MONGO_URI is not defined. Set it in Render Environment Variables."
  );
  process.exit(1);
}

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    // Optional: start server even if DB fails
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT} without DB connection`)
    );
  });
