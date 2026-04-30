function BackLog() {
  return (
    <div className="min-h-screen p-8 bg-blue-400">

      {/* Header */}
      <div className="w-full max-w-6xl bg-gray-700 h-25">
        <span className="text-sm text-blue-500">BACKLOG / CURRENT</span>

        <div className="flex items-center justify-between w-full bg-amber-200 h-14">
          <span className="text-3xl font-bold text-white bg-amber-900">
            DEVELOPER TASK
          </span>

          <div className="flex items-center justify-center h-8 gap-1 w-44 rounded-2xl bg-amber-600">
            <button className="w-20 h-6 text-xs bg-red-400 rounded-2xl">
              ACTIVE
            </button>
            <button className="w-20 h-6 text-xs bg-red-400 rounded-2xl">
              COMPLETED
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 w-full max-w-6xl mt-6 p-2 rounded-2xl bg-[#1a1a1a]">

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
      
    </div>
  );
}

export default BackLog;