import express from "express";
import { getStudents, createStudent, deleteStudent, updateStudent } from "../controllers/studentController.js";
import { authMiddleware } from "../controllers/authController.js";

const router = express.Router();

router.get("/students", authMiddleware, getStudents);
router.post("/students", authMiddleware, createStudent);
router.delete("/students/:id", authMiddleware, deleteStudent);
router.put("/students/:id", updateStudent);
export default router;