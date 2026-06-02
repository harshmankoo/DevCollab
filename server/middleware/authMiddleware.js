import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {

  console.log("🔥 AUTH MIDDLEWARE HIT");

  const token = req.cookies.token;

  console.log("🔥 AUTH HIT");
  console.log("🍪 COOKIE TOKEN:", req.cookies.token);

  if (!token) {
    return res.status(401).json({
      message: "Not Authorized",
    });
  }

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("✅ DECODED:", decoded);

    const user = await User.findById(decoded.id)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    console.log("👤 USER:", user.email);

    req.user = user;

    next();

  } catch (error) {

    console.log("❌ JWT ERROR:", error.message);

    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

export default protect;