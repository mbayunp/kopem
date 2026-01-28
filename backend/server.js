// server.js atau index.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import sequelize from "./config/db.js";

// --- IMPORT MODEL DI SINI AGAR SYNC BERJALAN ---
import User from "./models/User.js";
import Post from "./models/Post.js"; 
import Article from "./models/Article.js";
// ----------------------------------------------

import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import articleRoutes from "./routes/articleRoutes.js";

const app = express();
app.use(cors({ credentials: true, origin: 'http://localhost:5173' }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/articles", articleRoutes);

// Jalankan sinkronisasi
sequelize.sync()
  .then(() => {
    console.log("✅ Database & All Tables Synced");
  })
  .catch((err) => console.log("❌ Sync Error: " + err.message));

app.listen(5000, () => console.log("Server running on port 5000"));