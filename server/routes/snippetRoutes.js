import express from "express";

import {
  createSnippet,
  getAllSnippets,
  updateSnippet,
  deleteSnippet,
} from "../controllers/snippetController.js";

const router = express.Router();

// Create Snippet
router.post("/", createSnippet);

// Get All Snippets
router.get("/", getAllSnippets);

// Update Snippet
router.put("/:id", updateSnippet);

// Delete Snippet
router.delete("/:id", deleteSnippet);

export default router;