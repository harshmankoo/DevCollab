import { useState } from "react";

function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  const handleGenerate = async () => {
    if (prompt.trim() === "") return;

    const currentQuestion = prompt;

    setLoading(true);
    setPrompt("");

    try {
      const res = await fetch("http://localhost:5000/api/ai/solve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: currentQuestion }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          _id: `dash-${Date.now()}-${prev.length}`,
          question: currentQuestion,
          answer: data.answer || "No answer received",
        },
      ]);
    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          _id: `dash-${Date.now()}-${prev.length}`,
          question: currentQuestion,
          answer: "Backend not reachable",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto text-center py-12 px-6 font-sans">
      <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold tracking-widest px-3.5 py-1.5 rounded-full mb-6 select-none">
        ✦ NEXT-GEN PREP ENGINE
      </div>

      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white leading-tight tracking-tight">
        What's your next <span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">big challenge?</span>
      </h1>

      <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed">
        Generate hyper-realistic coding and architectural interview questions
        tailored to your target company and role.
      </p>

      <div className="bg-[#0e1017] border border-white/[0.08] rounded-xl p-2.5 max-w-2xl mx-auto flex items-center gap-2 shadow-[0_0_50px_-12px_rgba(0,0,0,0.6)] focus-within:border-blue-500/40 transition-colors duration-200">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Senior Frontend at Stripe"
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-600 px-4"
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-wider active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div className="flex justify-center items-center gap-2 mt-6 flex-wrap select-none">
        <span className="text-[9px] font-bold text-slate-500 tracking-widest mr-1">
          QUICK STARTS:
        </span>

        <button
          onClick={() => setPrompt("Distributed Systems")}
          className="bg-[#0e1017] hover:bg-white/[0.04] border border-white/[0.06] text-slate-400 hover:text-slate-200 text-xs px-3.5 py-1.5 rounded-full transition duration-150 cursor-pointer"
        >
          Distributed Systems
        </button>

        <button
          onClick={() => setPrompt("React Patterns")}
          className="bg-[#0e1017] hover:bg-white/[0.04] border border-white/[0.06] text-slate-400 hover:text-slate-200 text-xs px-3.5 py-1.5 rounded-full transition duration-150 cursor-pointer"
        >
          React Patterns
        </button>

        <button
          onClick={() => setPrompt("Concurrency in Go")}
          className="bg-[#0e1017] hover:bg-white/[0.04] border border-white/[0.06] text-slate-400 hover:text-slate-200 text-xs px-3.5 py-1.5 rounded-full transition duration-150 cursor-pointer"
        >
          Concurrency in Go
        </button>
      </div>

      <div className="mt-12 space-y-6 max-w-3xl mx-auto">
        {messages.map((item, index) => (
          <div
            key={item._id || index}
            className="bg-[#0e1017] border border-white/[0.08] p-6 rounded-2xl text-left shadow-lg space-y-5"
          >
            <div>
              <h3 className="text-blue-400 font-bold text-xs uppercase tracking-wider mb-1">
                Question {index + 1}
              </h3>
              <p className="text-white text-sm font-semibold leading-relaxed mt-1">{item.question}</p>
            </div>

            <div className="border-t border-white/[0.06] pt-4">
              <h3 className="text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2">
                Answer {index + 1}
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed whitespace-pre-line bg-black/20 p-4 rounded-xl border border-white/[0.04]">
                {item.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
