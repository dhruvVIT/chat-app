import express from "express";
import User from "../models/user-model.js";
import { protectRoute } from "../middleware/auth-middleware.js";

const router = express.Router();

// ✅ PROTECTED ROUTE
router.get("/", protectRoute, async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const users = await User.find({
      _id: { $ne: loggedInUserId }, // ✅ exclude yourself
    }).select("-password");

    res.json(users);
  } catch (err) {
    console.log("USER ROUTE ERROR:", err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

export default router;