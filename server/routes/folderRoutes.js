import express from "express";

import {
  createFolder,
  getFolders,
  deleteFolder,
} from "../controllers/folderController.js";

const router = express.Router();

// CREATE FOLDER
router.post("/", createFolder);

// GET FOLDERS BY PROJECT
router.get(
  "/project/:projectId",
  getFolders
);

// DELETE FOLDER
router.delete("/:id", deleteFolder);

export default router;  