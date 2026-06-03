import express from "express";
import protect from "../middleware/authMiddleware.js";
import User from "../models/User.js";

import {
  getCurrentUser,
  updateProfile,
} from "../Controllers/userController.js";

const router = express.Router();

/**
 * ✅ GET ALL USERS (FOR CHAT SIDEBAR)
 * URL: /api/users
 */
router.get("/", protect, async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.user._id }, // exclude current user
      workspaceId: req.user.workspaceId, // only same workspace members
    }).select("-password");

    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

/**
 * GET CURRENT USER
 * URL: /api/users/me
 */
router.get("/me", protect, getCurrentUser);

/**
 * UPDATE PROFILE
 * URL: /api/users/profile
 */
router.put("/profile", protect, updateProfile);

export default router;