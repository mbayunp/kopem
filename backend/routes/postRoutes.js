import express from "express";
import { getPosts, createPost, deletePost } from "../controllers/postController.js";
import { authMiddleware } from "../controllers/authController.js";
import { upload } from "../controllers/RegistrationController.js";

const router = express.Router();
router.get("/", getPosts);
router.post("/", authMiddleware, upload.single('image'), createPost);

router.delete("/:id", authMiddleware, deletePost);

export default router;