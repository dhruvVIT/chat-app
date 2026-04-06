import jwt from "jsonwebtoken";
import User from "../models/user-model.js";

export const protectRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;

    if (!token) {
      return res.status(401).json({ error: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    req.user = user; // ✅ VERY IMPORTANT

    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};