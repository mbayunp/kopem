import express from "express";
import {
  getRegistrations,
  registerStudent,
  checkNIK,
  verifyAndUpload,
  updateRegistrationStatus,
  deleteRegistration,
  upload
} from "../controllers/RegistrationController.js";

const router = express.Router();

router.get("/registrations", getRegistrations);
router.get("/check-registration/:nik", checkNIK);
router.post("/registrations", registerStudent);

router.post(
  "/verify-berkas",
  upload.fields([
    { name: "akta", maxCount: 1 },
    { name: "kk", maxCount: 1 },
    { name: "ktp", maxCount: 1 },
    { name: "foto", maxCount: 1 }
  ]),
  verifyAndUpload
);

router.patch("/registrations/:id", updateRegistrationStatus);
router.delete("/registrations/:id", deleteRegistration);

export default router;
