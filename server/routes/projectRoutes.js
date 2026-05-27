import express from "express";

import {
  createProject,
  getProjects,
  getProjectById,
  deleteProject,
} from "../controllers/projectController.js";

const router = express.Router();

// Create Project
router.post("/", createProject);

// Get All Projects
router.get("/", getProjects);

// Get Single Project
router.get("/:id", getProjectById);

// Delete Project
router.delete("/:id", deleteProject);

export default router;