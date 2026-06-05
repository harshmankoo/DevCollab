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
    const res = await fetch(
  `${import.meta.env.VITE_BACKEND_URL}/api/ai/solve`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: currentQuestion,
    }),
  }
);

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
          <article
            key={item._id || index}
            className="bg-gradient-to-br from-black/60 to-[#071018]/60 border border-white/[0.04] p-6 rounded-3xl text-left shadow-2xl space-y-6 transition-all duration-250"
          >
            <header>
              <h3 className="text-blue-300 font-semibold text-xs uppercase tracking-wider mb-1">
                Question {index + 1}
              </h3>
              <p className="text-white text-lg font-medium leading-relaxed mt-1">{item.question}</p>
            </header>

            <section className="pt-2">
              <h4 className="text-emerald-300 font-bold text-xs uppercase tracking-wider mb-3">
                Answer {index + 1}
              </h4>

              <div className="prose prose-invert max-w-full text-slate-200 text-sm leading-7">
                {renderRichAnswer(item.answer)}
              </div>
            </section>
          </article>
        ))}
      </div>
    </div>
  );
}

// Lightweight UI-only renderer for answer text.
// Supports headings (#), code fences (```), inline code (`), bullet lists (-/*), numbered lists, and paragraphs.
function renderRichAnswer(answer) {
  if (!answer && answer !== "") return null;

  const parts = [];
  const lines = String(answer).replace(/\r\n/g, "\n").split('\n');

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // Code fence
    if (/^```/.test(line)) {
      const fenceLang = line.replace(/^```/, '').trim();
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i])) {
        codeLines.push(lines[i]);
        i += 1;
      }
      // skip closing fence
      i += 1;

      parts.push(
        <pre key={parts.length} className="bg-black/70 border border-white/[0.04] rounded-xl p-4 overflow-auto text-xs">
          <code className="font-mono text-xs leading-relaxed whitespace-pre">{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    // Heading
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      const key = parts.length;
      if (level === 1) parts.push(<h2 key={key} className="text-white text-lg font-bold mt-2 mb-1">{text}</h2>);
      else if (level === 2) parts.push(<h3 key={key} className="text-white text-base font-semibold mt-2 mb-1">{text}</h3>);
      else parts.push(<h4 key={key} className="text-white text-sm font-semibold mt-2 mb-1">{text}</h4>);
      i += 1;
      continue;
    }

    // Bullet list
    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''));
        i += 1;
      }
      parts.push(
        <ul key={parts.length} className="list-disc ml-5 space-y-1 text-slate-300">
          {items.map((it, idx) => (
            <li key={idx} className="text-sm">{renderInlineCodeAndLinks(it)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // Numbered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\.\s+/, ''));
        i += 1;
      }
      parts.push(
        <ol key={parts.length} className="list-decimal ml-5 space-y-1 text-slate-300">
          {items.map((it, idx) => (
            <li key={idx} className="text-sm">{renderInlineCodeAndLinks(it)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // Empty line -> paragraph break
    if (line.trim() === "") {
      parts.push(<div key={parts.length} className="my-2" />);
      i += 1;
      continue;
    }

    // Regular paragraph (possibly multi-line until blank)
    const paraLines = [line];
    i += 1;
    while (i < lines.length && lines[i].trim() !== "") {
      paraLines.push(lines[i]);
      i += 1;
    }

    parts.push(
      <p key={parts.length} className="text-slate-300 text-sm leading-7 whitespace-pre-wrap">
        {renderInlineCodeAndLinks(paraLines.join('\n'))}
      </p>,
    );
  }

  return parts;
}

function renderInlineCodeAndLinks(text) {
  // Replace inline code `code` with <code>
  const elements = [];
  let remaining = text;
  const inlineCodeRegex = /`([^`]+)`/;
  while (remaining.length) {
    const m = remaining.match(inlineCodeRegex);
    if (!m) {
      elements.push(remaining);
      break;
    }
    const before = remaining.slice(0, m.index);
    if (before) elements.push(before);
    elements.push(<code key={elements.length} className="bg-white/5 border border-white/[0.04] px-1 py-0.5 rounded text-xs font-mono">{m[1]}</code>);
    remaining = remaining.slice(m.index + m[0].length);
  }

  // Simple link detection in final strings
  return elements.map((el, idx) => {
    if (typeof el !== 'string') return <span key={idx}>{el}</span>;
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = [];
    let lastIndex = 0;
    let match;
    while ((match = urlRegex.exec(el)) !== null) {
      const pre = el.slice(lastIndex, match.index);
      if (pre) parts.push(pre);
      parts.push(
        <a key={`${idx}-${match.index}`} href={match[0]} className="text-blue-400 underline" target="_blank" rel="noopener noreferrer">
          {match[0]}
        </a>,
      );
      lastIndex = match.index + match[0].length;
    }
    const rest = el.slice(lastIndex);
    if (rest) parts.push(rest);

    return <span key={idx}>{parts}</span>;
  });
}

export default Dashboard;