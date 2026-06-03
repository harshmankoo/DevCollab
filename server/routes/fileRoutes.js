import express from "express";

import upload from "../middleware/uploadMiddleware.js";

import {
  uploadFile,
  getFiles,
  deleteFile,
} from "../Controllers/fileController.js";

const router = express.Router();

// UPLOAD FILE
router.post(
  "/upload",
  upload.single("file"),
  (req, res, next) => {
    console.log("UPLOAD ROUTE HIT");

    console.log("BODY:", req.body);

    console.log("FILE:", req.file?.originalname);

    next();
  },
  uploadFile
);

// GET FILES
router.get("/project/:projectId", getFiles);

// DELETE FILE
router.delete("/:id", deleteFile);

export default router;