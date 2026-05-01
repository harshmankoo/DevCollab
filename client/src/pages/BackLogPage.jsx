import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

function BackLog() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [subtaskInputs, setSubtaskInputs] = useState({});
  const [filter, setFilter] = useState("active");

  // Add main task
  const handleAddTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      subtasks: [],
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  // Delete task
  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  // Add subtask
  const handleAddSubtask = (taskId) => {
    const subtaskText = subtaskInputs[taskId];

    if (!subtaskText || subtaskText.trim() === "") return;

    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: [
            ...task.subtasks,
            {
              id: Date.now(),
              title: subtaskText,
              completed: false,
            },
          ],
        };
      }
      return task;
    });

    setTasks(updatedTasks);
    setSubtaskInputs({
      ...subtaskInputs,
      [taskId]: "",
    });
  };

  // Toggle subtask completion
  const handleToggleSubtask = (taskId, subtaskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          subtasks: task.subtasks.map((subtask) =>
            subtask.id === subtaskId
              ? { ...subtask, completed: !subtask.completed }
              : subtask
          ),
        };
      }
      return task;
    });

    setTasks(updatedTasks);
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    const isCompleted =
      task.subtasks.length > 0 &&
      task.subtasks.every((subtask) => subtask.completed);

    if (filter === "active") return !isCompleted;
    if (filter === "completed") return isCompleted;

    return true;
  });


    return (
  <div className="min-h-screen p-8 bg-[#0f172a] text-white">
    {/* Header */}
    <div className="w-full max-w-6xl">
      <span className="text-xs font-semibold tracking-[0.3em] text-blue-400">
        BACKLOG / CURRENT
      </span>

      <div className="flex items-center justify-between mt-3">
        <h1 className="text-4xl font-black tracking-tight">
          Developer Tasks
        </h1>

        <div className="flex items-center gap-1 p-1 bg-black rounded-2xl shadow-lg">
          <button
            onClick={() => setFilter("active")}
            className={`px-5 py-2 text-xs font-semibold rounded-xl transition ${
              filter === "active"
                ? "bg-blue-300 text-black"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            ACTIVE
          </button>

          <button
            onClick={() => setFilter("completed")}
            className={`px-5 py-2 text-xs font-semibold rounded-xl transition ${
              filter === "completed"
                ? "bg-blue-300 text-black"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            COMPLETED
          </button>
        </div>
      </div>
    </div>

    {/* Search */}
    <div className="flex items-center gap-4 w-full max-w-6xl mt-10 p-3 rounded-3xl bg-[#111827] border border-white/5 shadow-2xl">
      <input
        type="text"
        placeholder="Search tasks by name, tag, or priority..."
        className="flex-1 h-12 px-5 rounded-2xl bg-[#0b0f17] text-gray-200 placeholder-gray-500 outline-none border border-white/5 focus:border-blue-400/50 transition"
      />

      <button className="h-12 px-7 bg-[#1f2937] text-gray-200 rounded-2xl hover:bg-[#273449] transition">
        Priority
      </button>

      <button className="h-12 px-7 bg-[#1f2937] text-gray-200 rounded-2xl hover:bg-[#273449] transition">
        Category
      </button>
    </div>

    {/* Add Task */}
    <div className="flex items-center justify-between w-full max-w-6xl mt-6 px-5 py-3 rounded-[28px] bg-[#1f1f1f] border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        placeholder="Add a new sprint task..."
        className="flex-1 text-lg font-semibold text-gray-200 placeholder-gray-500 bg-transparent outline-none"
      />

      <button
        onClick={handleAddTask}
        className="flex items-center justify-center w-12 h-12 text-black transition bg-blue-300 rounded-2xl hover:scale-105 hover:bg-blue-200 shadow-lg"
      >
        <Plus size={22} />
      </button>
    </div>

    {/* Task Cards */}
    <div className="flex flex-col w-full max-w-6xl gap-5 mt-8">
      {filteredTasks.map((task) => {
        const isMainCompleted =
          task.subtasks.length > 0 &&
          task.subtasks.every((subtask) => subtask.completed);

        return (
          <div
            key={task.id}
            className="group bg-[#1f1f1f] rounded-[28px] p-6 text-white border border-white/5 shadow-xl hover:border-blue-300/30 hover:shadow-2xl transition"
          >
            <div className="flex items-start gap-4">
              <input
                type="checkbox"
                checked={isMainCompleted}
                readOnly
                className="mt-2 h-5 w-5 accent-blue-300"
              />

              <div className="w-full">
                <div className="flex items-center justify-between gap-4">
                  <h2
                    className={`text-xl font-bold ${
                      isMainCompleted
                        ? "line-through text-gray-500"
                        : "text-white"
                    }`}
                  >
                    {task.title}
                  </h2>

                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="opacity-70 hover:opacity-100 text-red-400 hover:text-red-300 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="px-3 py-1 text-[10px] font-bold tracking-wider text-orange-200 bg-orange-900/70 rounded-full border border-orange-300/10">
                    HIGH PRIORITY
                  </span>

                  <span className="px-3 py-1 text-[10px] font-bold tracking-wider text-blue-200 bg-blue-900/70 rounded-full border border-blue-300/10">
                    BACKEND
                  </span>

                  <span className="px-3 py-1 text-[10px] font-bold tracking-wider text-gray-300 bg-gray-700 rounded-full border border-white/10">
                    FEATURE
                  </span>
                </div>

                {/* Add Subtask */}
                {!isMainCompleted && (
                  <div className="flex items-center gap-2 mt-5">
                    <input
                      type="text"
                      value={subtaskInputs[task.id] || ""}
                      onChange={(e) =>
                        setSubtaskInputs({
                          ...subtaskInputs,
                          [task.id]: e.target.value,
                        })
                      }
                      placeholder="Add subtask..."
                      className="w-full px-4 py-3 text-sm text-gray-300 bg-[#111111] rounded-2xl outline-none placeholder-gray-500 border border-white/5 focus:border-blue-400/40 transition"
                    />

                    <button
                      onClick={() => handleAddSubtask(task.id)}
                      className="px-5 py-3 text-sm font-semibold text-black bg-blue-300 rounded-2xl hover:bg-blue-200 transition"
                    >
                      Add
                    </button>
                  </div>
                )}

                {/* Subtasks */}
                <div className="pl-5 mt-5 space-y-3 border-l border-gray-700">
                  {task.subtasks.map((subtask) => (
                    <div
                      key={subtask.id}
                      className="flex items-center gap-3 text-sm"
                    >
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        onChange={() =>
                          handleToggleSubtask(task.id, subtask.id)
                        }
                        className="h-4 w-4 accent-blue-300"
                      />

                      <span
                        className={`${
                          subtask.completed
                            ? "line-through text-gray-600"
                            : "text-gray-400"
                        }`}
                      >
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
  
}

export default BackLog;