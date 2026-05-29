import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  getCurrentUser,
  updateProfile,
} from "../controllers/userController.js";

const router = express.Router();


// PROTECTED ROUTES
router.get("/me", protect, getCurrentUser);

router.put("/profile", protect, updateProfile);

export default router;