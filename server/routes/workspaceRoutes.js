import express from "express";
import requireAuth from "../middleware/authMiddleware.js";
import Workspace from "../models/Workspace.js";
import User from "../models/User.js";

const router = express.Router();

// Generate a random 6 character invite code
const generateInviteCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

// Create a new workspace
router.post("/create", requireAuth, async (req, res) => {
  try {
    const { name } = req.body;
    
    // Check if user already has a workspace
    const user = await User.findById(req.user._id);
    if (user.workspaceId) {
      return res.status(400).json({ error: "User already belongs to a workspace" });
    }

    const newWorkspace = new Workspace({
      name: name || "My Workspace",
      ownerId: req.user._id,
      inviteCode: generateInviteCode(),
      members: [req.user._id],
    });

    await newWorkspace.save();

    user.workspaceId = newWorkspace._id;
    await user.save();

    res.status(201).json(newWorkspace);
  } catch (error) {
    console.error("Error creating workspace:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Join an existing workspace using invite code
router.post("/join", requireAuth, async (req, res) => {
  try {
    const { inviteCode } = req.body;
    
    // Check if user already has a workspace
    const user = await User.findById(req.user._id);
    if (user.workspaceId) {
      return res.status(400).json({ error: "User already belongs to a workspace" });
    }

    const workspace = await Workspace.findOne({ inviteCode });
    if (!workspace) {
      return res.status(404).json({ error: "Invalid invite code" });
    }

    workspace.members.push(req.user._id);
    await workspace.save();

    user.workspaceId = workspace._id;
    await user.save();

    res.status(200).json(workspace);
  } catch (error) {
    console.error("Error joining workspace:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get current workspace
router.get("/current", requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.workspaceId) {
      return res.status(404).json({ error: "No workspace found for user" });
    }

    const workspace = await Workspace.findById(user.workspaceId).populate("members", "name email avatar");
    res.status(200).json(workspace);
  } catch (error) {
    console.error("Error fetching workspace:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
