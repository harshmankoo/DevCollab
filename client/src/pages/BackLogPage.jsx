import { useState } from "react";
import { Plus } from "lucide-react";

function BackLog() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (taskInput.trim() === "") return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-800">
      {/* Header */}
      <div className="w-full max-w-6xl h-25">
        <span className="text-sm text-blue-500">BACKLOG / CURRENT</span>

        <div className="flex items-center justify-between w-full h-14">
          <span className="text-3xl font-bold text-white">
            DEVELOPER TASK
          </span>

          <div className="flex items-center justify-center h-8 gap-1 bg-black rounded-lg w-44">
            <button className="w-20 h-6 text-xs bg-gray-400 rounded-lg">
              ACTIVE
            </button>
            <button className="w-20 h-6 text-xs bg-gray-400 rounded-lg">
              COMPLETED
            </button>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4 w-full max-w-6xl mt-4 p-2 rounded-2xl bg-[#1a1a1a]">
        <input
          type="text"
          placeholder="Search tasks by name, tag, or priority..."
          className="flex-1 h-10 px-4 rounded-xl bg-[#111111] text-white outline-none"
        />

        <button className="h-10 px-6 bg-[#2a2a2a] text-white rounded-xl">
          Priority
        </button>

        <button className="h-10 px-6 bg-[#2a2a2a] text-white rounded-xl">
          Category
        </button>
      </div>

      {/* Add Task */}
      <div className="flex items-center justify-between w-full max-w-6xl mt-6 px-4 py-2 rounded-3xl bg-[#1f1f1f] shadow-lg">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Add a new sprint task..."
          className="flex-1 font-semibold text-gray-300 placeholder-gray-500 bg-transparent outline-none"
        />

        <button
          onClick={handleAddTask}
          className="flex items-center justify-center w-10 h-10 text-3xl font-semibold text-black transition bg-blue-300 rounded-2xl hover:scale-105"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Task Cards */}
      <div className="flex flex-col w-full max-w-6xl gap-4 mt-8">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-[#1f1f1f] rounded-3xl p-6 text-white"
          >
            <div className="flex items-start gap-4">
              <input type="checkbox" className="mt-1" />

              <div>
                <h2 className="text-xl font-bold">{task.title}</h2>

                <div className="flex gap-2 mt-4">
                  <span className="px-3 py-1 text-xs text-orange-200 bg-orange-900 rounded-full">
                    HIGH PRIORITY
                  </span>

                  <span className="px-3 py-1 text-xs text-blue-200 bg-blue-900 rounded-full">
                    BACKEND
                  </span>

                  <span className="px-3 py-1 text-xs text-gray-300 bg-gray-700 rounded-full">
                    FEATURE
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BackLog;