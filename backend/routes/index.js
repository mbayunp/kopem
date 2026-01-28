import express from "express";
import authRoutes from "./authRoutes.js";
// import postRoutes from "./postRoutes.js"; // Nanti dibuat untuk postingan MI/RA
// import articleRoutes from "./articleRoutes.js"; // Nanti dibuat untuk artikel edukasi

const router = express.Router();

// Menghubungkan semua modul rute ke satu router utama
router.use("/auth", authRoutes);

// Anda bisa menambahkan prefix rute lain di sini nanti
// router.use("/posts", postRoutes);
// router.use("/articles", articleRoutes);

export default router;