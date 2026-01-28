import express from "express";
import { getArticles, createArticle, deleteArticle } from "../controllers/articleController.js";
import { authMiddleware } from "../controllers/authController.js";

const router = express.Router();

router.get("/", authMiddleware, getArticles);
router.post("/", authMiddleware, createArticle);
router.delete("/:id", authMiddleware, deleteArticle);

export default router;