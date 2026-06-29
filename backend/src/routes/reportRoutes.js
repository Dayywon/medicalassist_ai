import express from "express";
import { listReports, uploadMedicalReport } from "../controllers/reportController.js";
import { protect } from "../middleware/authMiddleware.js";
import { uploadReport } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", protect, listReports);
router.post("/", protect, uploadReport.single("report"), uploadMedicalReport);

export default router;
