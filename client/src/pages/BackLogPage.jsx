import { useEffect, useState } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../api/backlogApi";

function BackLog() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [subtaskInputs, setSubtaskInputs] = useState({});
  const [filter, setFilter] = useState("active");
  const [searchInput, setSearchInput] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      console.log("Error fetching tasks:", error);
    }
  };

  const isTaskCompleted = (task) => {
    if (task.completed) return true;

    return (
      task.subtasks.length > 0 &&
      task.subtasks.every((subtask) => subtask.completed)
    );
  };

  const handleAddTask = async () => {
    if (taskInput.trim() === "") return;

    try {
      if (editingTaskId) {
        const response = await updateTask(editingTaskId, {
          taskTitle: taskInput,
        });

        setTasks(
          tasks.map((task) =>
            task._id === editingTaskId ? response.data : task
          )
        );

        setEditingTaskId(null);
        setTaskInput("");
        return;
      }

      const response = await createTask({
        taskTitle: taskInput,
        completed: false,
        subtasks: [],
      });

      setTasks([response.data, ...tasks]);
      setTaskInput("");
    } catch (error) {
      console.log("Error adding/updating task:", error);
    }
  };

  const handleEditTask = (task) => {
    setTaskInput(task.taskTitle);
    setEditingTaskId(task._id);
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await deleteTask(taskId);

      setTasks(tasks.filter((task) => task._id !== taskId));

      if (editingTaskId === taskId) {
        setEditingTaskId(null);
        setTaskInput("");
      }
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };

  const handleToggleMainTask = async (taskId) => {
    const task = tasks.find((task) => task._id === taskId);
    const newCompletedValue = !isTaskCompleted(task);

    const updatedTaskData = {
      ...task,
      completed: newCompletedValue,
      subtasks: task.subtasks.map((subtask) => ({
        ...subtask,
        completed: newCompletedValue,
      })),
    };

    try {
      const response = await updateTask(taskId, updatedTaskData);

      setTasks(
        tasks.map((task) => (task._id === taskId ? response.data : task))
      );
    } catch (error) {
      console.log("Error updating main task:", error);
    }
  };

  const handleAddSubtask = async (taskId) => {
    const subtaskText = subtaskInputs[taskId];

    if (!subtaskText || subtaskText.trim() === "") return;

    const task = tasks.find((task) => task._id === taskId);

    const updatedTaskData = {
      ...task,
      completed: false,
      subtasks: [
        ...task.subtasks,
        {
          title: subtaskText,
          completed: false,
        },
      ],
    };

    try {
      const response = await updateTask(taskId, updatedTaskData);

      setTasks(
        tasks.map((task) => (task._id === taskId ? response.data : task))
      );

      setSubtaskInputs({ ...subtaskInputs, [taskId]: "" });
    } catch (error) {
      console.log("Error adding subtask:", error);
    }
  };

  const handleToggleSubtask = async (taskId, subtaskId) => {
    const task = tasks.find((task) => task._id === taskId);

    const updatedSubtasks = task.subtasks.map((subtask) =>
      subtask._id === subtaskId
        ? { ...subtask, completed: !subtask.completed }
        : subtask
    );

    const allSubtasksCompleted =
      updatedSubtasks.length > 0 &&
      updatedSubtasks.every((subtask) => subtask.completed);

    const updatedTaskData = {
      ...task,
      subtasks: updatedSubtasks,
      completed: allSubtasksCompleted,
    };

    try {
      const response = await updateTask(taskId, updatedTaskData);

      setTasks(
        tasks.map((task) => (task._id === taskId ? response.data : task))
      );
    } catch (error) {
      console.log("Error updating subtask:", error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const completed = isTaskCompleted(task);

    if (filter === "active" && completed) return false;
    if (filter === "completed" && !completed) return false;

    return task.taskTitle.toLowerCase().includes(searchInput.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      {/* Header Section */}
      <div className="sticky top-0 z-40 bg-transparent backdrop-blur-sm border-b border-slate-800/20">
        <div className="w-full px-6 lg:px-8 py-6">
          <div className="flex flex-col gap-6 lg:gap-0 lg:flex-row lg:items-center lg:justify-between">
            {/* Title and Label */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
                Backlog Management
              </span>
              <h1 className="text-3xl lg:text-4xl font-bold text-slate-50 tracking-tight">
                Developer Tasks
              </h1>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1.5">
              <button
                onClick={() => setFilter("active")}
                className={`px-4 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  filter === "active"
                    ? "bg-slate-700 text-blue-400 shadow-sm border border-slate-600"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                }`}
              >
                Active
              </button>

              <button
                onClick={() => setFilter("completed")}
                className={`px-4 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${
                  filter === "completed"
                    ? "bg-slate-700 text-blue-400 shadow-sm border border-slate-600"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                }`}
              >
                Completed
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full px-6 lg:px-8 py-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Search Section */}
          <div className="relative">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search tasks by name..."
              className="w-full px-4 py-3 text-sm bg-slate-800 border border-slate-700 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Add Task Section */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-slate-800 border border-slate-700 rounded-lg p-4 shadow-sm">
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddTask();
              }}
              placeholder={
                editingTaskId ? "Update your task..." : "Add a new task..."
              }
              className="flex-1 px-4 py-3 text-sm bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
            />

            <button
              onClick={handleAddTask}
              className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200 whitespace-nowrap"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">{editingTaskId ? "Update" : "Add"}</span>
            </button>
          </div>

          {/* Tasks List */}
          <div className="space-y-4">
            {filteredTasks.length === 0 ? (
              <div className="py-12 text-center">
                <p className="text-slate-400 text-sm">
                  {searchInput ? "No tasks match your search" : "No tasks yet. Create one to get started!"}
                </p>
              </div>
            ) : (
              filteredTasks.map((task, index) => {
                const isMainCompleted = isTaskCompleted(task);

                return (
                  <div
                    key={task._id}
                    className="bg-slate-800 border border-slate-700 rounded-lg p-5 shadow-sm hover:shadow-md hover:border-slate-600 transition-all duration-200 group"
                  >
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <input
                        type="checkbox"
                        checked={isMainCompleted}
                        onChange={() => handleToggleMainTask(task._id)}
                        className="mt-1 h-5 w-5 text-blue-500 border-slate-600 rounded cursor-pointer focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                      />

                      {/* Task Content */}
                      <div className="flex-1 min-w-0">
                        {/* Task Title and Actions */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                          <h2
                            className={`text-base font-semibold break-words ${
                              isMainCompleted
                                ? "line-through text-slate-500"
                                : "text-slate-100"
                            }`}
                          >
                            <span className="mr-3 inline-block w-6 text-sm font-medium text-slate-500">{index + 1}.</span>
                            {task.taskTitle}
                          </h2>

                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 sm:opacity-100">
                            <button
                              onClick={() => handleEditTask(task)}
                              className="p-2 text-slate-500 hover:text-blue-400 hover:bg-slate-700 rounded-md transition-all duration-200"
                              title="Edit task"
                            >
                              <Pencil size={18} />
                            </button>

                            <button
                              onClick={() => handleDeleteTask(task._id)}
                              className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-700 rounded-md transition-all duration-200"
                              title="Delete task"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        {/* Subtask Input (when task not completed) */}
                        {!isMainCompleted && (
                          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-4 pt-3 border-t border-slate-700">
                            <input
                              type="text"
                              value={subtaskInputs[task._id] || ""}
                              onChange={(e) =>
                                setSubtaskInputs({
                                  ...subtaskInputs,
                                  [task._id]: e.target.value,
                                })
                              }
                              onKeyDown={(e) => {
                                if (e.key === "Enter") handleAddSubtask(task._id);
                              }}
                              placeholder="Add a subtask..."
                              className="flex-1 px-3 py-2.5 text-sm bg-slate-700 border border-slate-600 rounded-md text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />

                            <button
                              onClick={() => handleAddSubtask(task._id)}
                              className="px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800 transition-all duration-200 whitespace-nowrap"
                            >
                              Add
                            </button>
                          </div>
                        )}

                        {/* Subtasks List */}
                        {task.subtasks.length > 0 && (
                          <div className="space-y-2 pt-3 border-t border-slate-700">
                            {task.subtasks.map((subtask, index) => (
                              <div
                                key={subtask._id}
                                className="flex items-start gap-3 py-2"
                              >
                                <span className="flex-shrink-0 w-6 text-xs font-medium text-slate-600 pt-1">
                                  {index + 1}.
                                </span>

                                <input
                                  type="checkbox"
                                  checked={subtask.completed}
                                  onChange={() =>
                                    handleToggleSubtask(task._id, subtask._id)
                                  }
                                  className="mt-1 h-4 w-4 text-blue-500 border-slate-600 rounded cursor-pointer focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-800"
                                />

                                <span
                                  className={`text-sm flex-1 break-words ${
                                    subtask.completed
                                      ? "line-through text-slate-500"
                                      : "text-slate-300"
                                  }`}
                                >
                                  {subtask.title}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BackLog; 