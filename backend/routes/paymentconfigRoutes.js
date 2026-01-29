import express from "express";
import { getPaymentConfig, updatePaymentConfig } from "../controllers/paymentController.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.get("/payment-config", getPaymentConfig);
router.post("/payment-config", upload.single("qris"), updatePaymentConfig);

export default router;
