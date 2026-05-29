import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  registerUser,
  loginUser,
  logoutUser,
} from "../controllers/authController.js";


const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/check", protect, (req, res) => {

  res.status(200).json({
    message: "Authorized",
  });

});

router.post("/logout", logoutUser);

export default router;