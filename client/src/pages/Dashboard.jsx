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
    <div className="w-full max-w-4xl mx-auto text-center mt-10 ">
      <div className="inline-flex items-center gap-2 bg-white/10 text-xs text-gray-300 px-3 py-1 rounded-full mb-4">
        ✦ NEXT-GEN PREP ENGINE
      </div>

      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
        What's your next <span className="text-blue-500">big challenge?</span>
      </h1>

      <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-8">
        Generate hyper-realistic coding and architectural interview questions
        tailored to your target company and role.
      </p>

      <div className="bg-black rounded-2xl p-2 max-w-2xl mx-auto flex items-center gap-2 shadow-2xl">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Senior Frontend at Stripe"
          className="flex-1 bg-transparent outline-none text-sm text-white placeholder-gray-500 px-5"
        />

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed text-black font-semibold px-6 py-3 rounded-2xl text-sm"
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
        <span className="text-[10px] text-gray-500 tracking-widest">
          QUICK STARTS:
        </span>

        <button
          onClick={() => setPrompt("Distributed Systems")}
          className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full"
        >
          Distributed Systems
        </button>

        <button
          onClick={() => setPrompt("React Patterns")}
          className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full"
        >
          React Patterns
        </button>

        <button
          onClick={() => setPrompt("Concurrency in Go")}
          className="bg-white/10 text-gray-300 text-xs px-3 py-1 rounded-full"
        >
          Concurrency in Go
        </button>
      </div>

      <div className="mt-8 space-y-5 max-w-3xl mx-auto">
        {messages.map((item, index) => (
          <div
            key={item._id || index}
            className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left"
          >
            <div className="mb-4">
              <h3 className="text-blue-400 font-semibold text-sm">
                Question {index + 1}
              </h3>
              <p className="text-white text-sm mt-1">{item.question}</p>
            </div>

            <div>
              <h3 className="text-green-400 font-semibold text-sm">
                Answer {index + 1}
              </h3>
              <p className="text-gray-300 text-sm whitespace-pre-line mt-1">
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
