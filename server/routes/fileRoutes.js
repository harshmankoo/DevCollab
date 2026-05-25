import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadFile,
  getFiles,
  deleteFile,
} from "../controllers/fileController.js";

const router = express.Router();

// Upload File
router.post(
  "/upload",
  upload.single("file"),
  uploadFile
);

// Get Files
router.get("/:projectId", getFiles);

// Delete File
router.delete("/:id", deleteFile);

export default router;