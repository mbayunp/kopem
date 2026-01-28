// backend/index.js
import express from "express";
import cors from "cors"; // Tambahkan CORS agar frontend bisa akses
import dotenv from "dotenv";
dotenv.config();

import sequelize from "./config/db.js"; // IMPORT INI
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";

// Import Model secara eksplisit agar Sequelize mendeteksi tabel baru
import User from "./models/User.js";
import Post from "./models/Post.js";
import Article from "./models/Article.js";

const app = express();

app.use(cors({ credentials: true, origin: 'http://localhost:5173' }));
app.use(express.json());

// Registrasi Route
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes); 
app.use("/api/articles", articleRoutes);

// Jalankan Sinkronisasi Database
sequelize.sync()
  .then(() => {
    console.log("✅ Database & Tables Synced");
    // Cek rute hanya setelah DB berhasil sync
    app._router.stack.forEach((r) => {
      if (r.route && r.route.path) {
        console.log("Jalur Aktif di Server: " + r.route.path);
      }
    });
  })
  .catch((err) => console.log("❌ Sync Error: " + err.message));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));