import DashboardLayout from "../Layouts/DashBoardLayout";

function Dashboard() {
  return <>
    <div>
      {/* <section className="min-h-screen bg-[#111111] text-white flex items-center justify-center pt-1"> */}
        <div className="w-full max-w-4xl text-center">

          {/* small badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 text-xs text-gray-300 px-3 py-1 rounded-full mb-4">
            ✦ NEXT-GEN PREP ENGINE
          </div>

          {/* heading */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            What's your next{" "}
            <span className="text-blue-500">big challenge?</span>
          </h1>

          {/* subtitle */}
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-8">
            Generate hyper-realistic coding and architectural interview questions
            tailored to your target company and role.
          </p>

          {/* input box */}
          <div className="bg-black rounded-full p-2 max-w-2xl mx-auto flex items-center gap-2 shadow-2xl">
            <input
              type="text"
              placeholder="e.g., Senior Frontend at Stripe, System Design at Google"
              className="flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-500 px-5"
            />

            <button className="bg-blue-500 hover:bg-blue-600 text-black font-semibold px-6 py-3 rounded-full text-sm">
              Generate
            </button>
          </div>

          {/* quick starts */}
          <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
            <span className="text-[10px] text-gray-500 tracking-widest">
              QUICK STARTS:
            </span>

            <button className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full">
              Distributed Systems
            </button>

            <button className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full">
              React Patterns
            </button>

            <button className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full">
              Concurrency in Go
            </button>
          </div>
        </div>


      {/* </section> */}


      <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
        <span className="text-xs text-gray-400">2 HOURS AGO</span>
        <h2 className="text-xl font-bold mt-2">
          Merged Pull Request #412 into{" "}
          <span className="text-blue-400">main</span>
        </h2>
        <p className="text-gray-400 mt-2">
          Refactored authentication middleware and optimized session handling.
        </p>
      </div>

      <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
        <span className="text-xs text-gray-400">2 HOURS AGO</span>
        <h2 className="text-xl font-bold mt-2">
          Merged Pull Request #412 into{" "}
          <span className="text-blue-400">main</span>
        </h2>
        <p className="text-gray-400 mt-2">
          Refactored authentication middleware and optimized session handling.
        </p>
      </div>

      <div className="bg-[#1b1b1b] border border-white/10 h-32 w-full rounded-xl mt-5 p-6">
        <span className="text-xs text-gray-400">2 HOURS AGO</span>
        <h2 className="text-xl font-bold mt-2">
          Merged Pull Request #412 into{" "}
          <span className="text-blue-400">main</span>
        </h2>
        <p className="text-gray-400 mt-2">
          Refactored authentication middleware and optimized session handling.
        </p>
      </div>
    </div>
  </>
}

export default Dashboard;