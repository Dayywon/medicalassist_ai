import express from "express";
import { healthcareChat, symptomChecker } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/symptoms", protect, symptomChecker);
router.post("/chat", protect, healthcareChat);

export default router;
