import express from "express";
import { getProgramsCount } from "../controllers/programController.js";
import { authMiddleware } from "../controllers/authController.js";

const router = express.Router();

router.get("/count", authMiddleware, getProgramsCount);

export default router;
