import express from "express";

import {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
} from "../Controllers/backlogController.js";

const router = express.Router();

// ======================
// CREATE TASK
// ======================

router.post("/", createTask);

// ======================
// GET ALL TASKS
// ======================

router.get("/", getAllTasks);

// ======================
// UPDATE TASK
// ======================

router.put("/:id", updateTask);

// ======================
// DELETE TASK
// ======================

router.delete("/:id", deleteTask);

export default router;