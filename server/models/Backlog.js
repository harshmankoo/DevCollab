import mongoose from "mongoose";

const backlogSchema = new mongoose.Schema(
  {
    taskTitle: String,

    completed: {
      type: Boolean,
      default: false,
    },

    subtasks: [
      {
        title: String,

        completed: {
          type: Boolean,
          default: false,
        },
      },
    ],
  },

  { timestamps: true }
);

const Task = mongoose.model("Task", backlogSchema);

export default Task;