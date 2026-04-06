import express from "express";
import { protectRoute } from "../middleware/auth-middleware.js";
import {
  getMessages,
  getUsersForSidebar,
  sendMessage,
} from "../controllers/message-controller.js";

const router = express.Router();

// users
router.get("/users", protectRoute, getUsersForSidebar);

// messages
router.get("/:id", protectRoute, getMessages);

// ✅ FIXED HERE
router.post("/:id", protectRoute, sendMessage);

export default router;