import express from "express";
import { deleteChat, getChat, listChats } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, listChats);
router.get("/:id", protect, getChat);
router.delete("/:id", protect, deleteChat);

export default router;
