function Dashboard() {
  return (
    <div className="space-y-6 text-white">

      <div>
        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-gray-400 mt-2">
          Here is your DevCollab dashboard overview.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">

        <div className="bg-[#1b2333] p-6 rounded-2xl">
          <h2 className="text-lg">Projects</h2>
          <p className="text-3xl font-bold mt-2">6</p>
        </div>

        <div className="bg-[#1b2333] p-6 rounded-2xl">
          <h2 className="text-lg">Snippets</h2>
          <p className="text-3xl font-bold mt-2">24</p>
        </div>

        <div className="bg-[#1b2333] p-6 rounded-2xl">
          <h2 className="text-lg">Files</h2>
          <p className="text-3xl font-bold mt-2">80</p>
        </div>

        <div className="bg-[#1b2333] p-6 rounded-2xl">
          <h2 className="text-lg">Team Members</h2>
          <p className="text-3xl font-bold mt-2">5</p>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;