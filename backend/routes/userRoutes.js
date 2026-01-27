import express from "express";
import { getUsersCount } from "../controllers/userController.js";
import { authMiddleware } from "../controllers/authController.js";

const router = express.Router();

// Endpoint hitung jumlah user
router.get("/count", authMiddleware, getUsersCount);

export default router;
