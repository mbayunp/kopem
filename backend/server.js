import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import sequelize from "./config/db.js";

// ===== IMPORT MODEL (WAJIB AGAR TABLE TERDETEKSI) =====
import User from "./models/User.js";
import Post from "./models/Post.js";
import Article from "./models/Article.js";
import Registration from "./models/Registration.js";
import PaymentConfig from "./models/PaymentConfig.js";
import Student from "./models/Student.js";
// =====================================================

import authRoutes from "./routes/authRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";
import paymentconfigRoutes from "./routes/paymentconfigRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

// ===== GLOBAL MIDDLEWARE =====
app.use(cors({
  credentials: true,
  origin: "http://localhost:5173"
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// ===== ROUTES =====
app.use("/api/auth", authRoutes);        // Auth only
app.use("/api", registrationRoutes);     // Registration & dashboard
app.use("/api/posts", postRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api", paymentconfigRoutes);
app.use("/api", studentRoutes);

// ===== DATABASE SYNC =====
(async () => {
  try {
    await sequelize.sync({ alter: true }); 
    console.log("✅ Database & Tables Synced and Updated");

    // ===== SAFE ROUTE DEBUG (DEV ONLY) =====
    if (process.env.NODE_ENV !== "production") {
      app._router.stack.forEach((layer) => {
        if (layer.handle && layer.handle.stack) {
          layer.handle.stack.forEach((sub) => {
            if (sub.route) {
              const methods = Object.keys(sub.route.methods)
                .join(",")
                .toUpperCase();
              console.log(`[OK] ${methods} ${sub.route.path}`);
            }
          });
        }
      });
    }

  } catch (err) {
    console.error("❌ Sync Error:", err.message);
  }
})();

// ===== SERVER =====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
