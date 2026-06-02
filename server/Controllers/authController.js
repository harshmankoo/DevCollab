import User from "../models/User.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";


// REGISTER
export const registerUser = async (req, res) => {
  console.log("Registering user with data:", req.body); // Debug log
  try {
    const { name, email, password } = req.body;

    // CHECK USER
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // HASH PASSWORD
    const salt = await bcrypt.genSalt(10);

    const hashedPassword = await bcrypt.hash(password, salt);

    // CREATE USER
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // GENERATE JWT
    const token = generateToken(user._id);

    // SAVE COOKIE
    const isProd = process.env.NODE_ENV === "production";
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd, // secure cookies in production
      sameSite: isProd ? "none" : "lax", // allow cross-site in production
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User Registered",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        workspaceId: user.workspaceId,
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // FIND USER
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    // MATCH PASSWORD
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    // TOKEN
    const token = generateToken(user._id);

    // COOKIE
    const isProd = process.env.NODE_ENV === "production";
    res.cookie("token", token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      message: "Login Success",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        workspaceId: user.workspaceId,
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// LOGOUT
export const logoutUser = async (req, res) => {

  const isProd = process.env.NODE_ENV === "production";
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
    secure: isProd,
    sameSite: isProd ? "none" : "strict",
  });

  res.status(200).json({
    message: "Logged Out",
  });
};