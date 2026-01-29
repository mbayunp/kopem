import express from "express";
import {
  login,
  register,
  getProfile,
  authMiddleware
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authMiddleware, getProfile);

export default router;
