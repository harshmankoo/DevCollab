import Task from "../models/Backlog.js";

// ======================
// CREATE TASK
// ======================

export const createTask = async (req, res) => {
  try {
    const { taskTitle, subtasks } = req.body;

    const newTask = await Task.create({
      taskTitle,
      subtasks,
      workspaceId: req.user.workspaceId,
    });

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({
      message: "Error creating task",
      error,
    });
  }
};

// ======================
// GET ALL TASKS
// ======================

export const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ workspaceId: req.user.workspaceId }).sort({
      createdAt: -1,
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching tasks",
      error,
    });
  }
};

// ======================
// UPDATE TASK
// ======================

export const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({
      message: "Error updating task",
      error,
    });
  }
};

// ======================
// DELETE TASK
// ======================

export const deleteTask = async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting task",
      error,
    });
  }
};