import express from "express";
import { login, getProfile, updateProfile, refreshToken } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login);
router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.post("/refresh-token", refreshToken);

export default router;
