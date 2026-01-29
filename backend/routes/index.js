import express from "express";
import authRoutes from "./authRoutes.js";
// import postRoutes from "./postRoutes.js"; // Nanti dibuat untuk postingan MI/RA
// import articleRoutes from "./articleRoutes.js"; // Nanti dibuat untuk artikel edukasi
import { registerStudent, getRegistrations } from "../controllers/RegistrationController.js";
const router = express.Router();

// Menghubungkan semua modul rute ke satu router utama
router.use("/auth", authRoutes);
router.post('/register-student', registerStudent);
router.get('/registrations', verifyToken, getRegistrations);
// Anda bisa menambahkan prefix rute lain di sini nanti
// router.use("/posts", postRoutes);
// router.use("/articles", articleRoutes);

export default router;