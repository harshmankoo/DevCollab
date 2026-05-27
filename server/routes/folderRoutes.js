import express from "express";

import {
  createFolder,
  getFolders,
} from "../controllers/folderController.js";

const router = express.Router();

// CREATE FOLDER
router.post("/", createFolder);

// GET FOLDERS BY PROJECT
router.get(
  "/project/:projectId",
  getFolders
);

export default router;  