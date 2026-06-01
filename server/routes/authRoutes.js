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

router.get("/check", (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ user: null });
  }

  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ user });
  } catch (err) {
    res.status(401).json({ user: null });
  }
});

router.post("/logout", logoutUser);

export default router;