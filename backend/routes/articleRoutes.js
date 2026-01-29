import express from "express";
import { getArticles, createArticle, deleteArticle } from "../controllers/articleController.js";
import { authMiddleware } from "../controllers/authController.js";
import { upload } from "../controllers/RegistrationController.js"; // Pastikan ini mengarah ke file di mana middleware upload didefinisikan

const router = express.Router();

router.get("/", getArticles);

router.post("/", authMiddleware, upload.single('image'), createArticle);

router.delete("/:id", authMiddleware, deleteArticle);

export default router;