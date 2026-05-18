import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

function BackLog() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [subtaskInputs, setSubtaskInputs] = useState({});
  const [filter, setFilter] = useState("active");
  const [searchInput, setSearchInput] = useState("");

  const isTaskCompleted = (task) => {
    if (task.completed) return true;

    return (
      task.subtasks.length > 0 &&
      task.subtasks.every((subtask) => subtask.completed)
    );
  };

  const handleAddTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      completed: false,
      subtasks: [],
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleToggleMainTask = (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        const newCompletedValue = !isTaskCompleted(task);

        return {
          ...task,
          completed: newCompletedValue,
          subtasks: task.subtasks.map((subtask) => ({
            ...subtask,
            completed: newCompletedValue,
          })),
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  };

  const handleAddSubtask = (taskId) => {
    const subtaskText = subtaskInputs[taskId];

    if (!subtaskText || subtaskText.trim() === "") return;

    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: false,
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
    setSubtaskInputs({ ...subtaskInputs, [taskId]: "" });
  };

  const handleToggleSubtask = (taskId, subtaskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        const updatedSubtasks = task.subtasks.map((subtask) =>
          subtask.id === subtaskId
            ? { ...subtask, completed: !subtask.completed }
            : subtask,
        );

        const allSubtasksCompleted =
          updatedSubtasks.length > 0 &&
          updatedSubtasks.every((subtask) => subtask.completed);

        return {
          ...task,
          subtasks: updatedSubtasks,
          completed: allSubtasksCompleted,
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    const completed = isTaskCompleted(task);

    // Active / Completed filter
    if (filter === "active" && completed) return false;
    if (filter === "completed" && !completed) return false;

    // Search filter
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchInput.toLowerCase());

    return matchesSearch;
  });

  return (
    <div className="min-h-screen p-8 bg-[#0f172a] text-white">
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

      <div className="flex items-center gap-4 w-full max-w-6xl mt-10 p-3 rounded-3xl bg-[#111827] border border-white/5 shadow-2xl">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search tasks by name"
          className="flex-1 h-12 px-5 rounded-2xl bg-[#0b0f17] text-gray-200 placeholder-gray-500 outline-none border border-white/5 focus:border-blue-400/50 transition"
        />
      </div>

      <div className="flex items-center justify-between w-full max-w-6xl mt-6 px-5 py-3 rounded-[28px] bg-[#1f1f1f] border border-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleAddTask();
            }
          }}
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

      <div className="flex flex-col w-full max-w-6xl gap-5 mt-8">
        {filteredTasks.map((task) => {
          const isMainCompleted = isTaskCompleted(task);

          return (
            <div
              key={task.id}
              className="group bg-[#1f1f1f] rounded-[28px] p-6 text-white border border-white/5 shadow-xl hover:border-blue-300/30 hover:shadow-2xl transition"
            >
              <div className="flex items-start gap-4">
                <input
                  type="checkbox"
                  checked={isMainCompleted}
                  onChange={() => handleToggleMainTask(task.id)}
                  className="mt-2 h-5 w-5 accent-blue-300 cursor-pointer"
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
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            handleAddSubtask(task.id);
                          }
                        }}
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

                  <div className="pl-5 mt-5 space-y-3 border-l border-gray-700">
                    {task.subtasks.map((subtask, index) => (
                      <div
                        key={subtask.id}
                        className="flex items-center gap-3 text-sm"
                      >
                        {/* Number */}
                        <span className="w-5 text-sm font-semibold text-gray-500">
                          {index + 1}.
                        </span>

                        {/* Checkbox */}
                        <input
                          type="checkbox"
                          checked={subtask.completed}
                          onChange={() =>
                            handleToggleSubtask(task.id, subtask.id)
                          }
                          className="h-4 w-4 accent-blue-300 cursor-pointer"
                        />

                        {/* Subtask Text */}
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
