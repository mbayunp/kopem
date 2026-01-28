import express from "express";
import { getPosts, createPost, deletePost } from "../controllers/postController.js";
import { authMiddleware } from "../controllers/authController.js"; //

const router = express.Router();

// Semua rute ini diproteksi oleh token JWT
router.get("/", authMiddleware, getPosts);
router.post("/", authMiddleware, createPost);
router.delete("/:id", authMiddleware, deletePost);

export default router;