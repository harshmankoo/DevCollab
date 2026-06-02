import { useState, useEffect } from "react";
import { BookOpen, Code2 } from "lucide-react";
import SnippetCard from "../components/Snippets/SnippetCard";
import SnippetForm from "../components/Snippets/SnippetForm";
import SnippetSearch from "../components/Snippets/SnippetSearch";

function getSnippetCategory(snippet) {
  return snippet.language || snippet.fileType || "";
}

function getLanguagesFromSnippets(snippets) {
  const languageList = [];

  snippets.forEach((snippet) => {
    const category = getSnippetCategory(snippet);

    if (category && !languageList.includes(category)) {
      languageList.push(category);
    }
  });

  return languageList.sort();
}

function getFilteredSnippets(snippets, searchTerm, languageFilter) {
  const searchText = searchTerm.trim().toLowerCase();

  return snippets.filter((snippet) => {
    const title = snippet.title?.toLowerCase() || "";
    const category = getSnippetCategory(snippet);
    const categoryText = category.toLowerCase();

    const searchMatches =
      title.includes(searchText) || categoryText.includes(searchText);

    const filterMatches =
      languageFilter === "all" || category === languageFilter;

    return searchMatches && filterMatches;
  });
}

export default function SnippetsPage() {
  const [snippets, setSnippets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [copiedId, setCopiedId] = useState(null);

  const fetchSnippets = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/snippets");
      const data = await res.json();

      setSnippets(data);
    } catch (error) {
      console.log("Error fetching snippets:", error);
    }
  };

  useEffect(() => {
    fetchSnippets();
  }, []);

  const languages = getLanguagesFromSnippets(snippets);

  const filteredSnippets = getFilteredSnippets(
    snippets,
    searchTerm,
    languageFilter
  );

  const hasNoSnippets = snippets.length === 0;
  const hasNoFilteredResults = filteredSnippets.length === 0;
  const emptyTitle = hasNoSnippets ? "No snippets yet" : "No matching snippets";
  const emptyMessage = hasNoSnippets
    ? "Add your first code snippet to start building your personal library."
    : "Try another search term or switch the filter back to all languages.";

  const handleAddSnippet = async (formData) => {
    try {
      const snippetData = {
        title: formData.title.trim(),
        language: formData.language.trim() || "Plain Text",
        code: formData.code.trim(),
        description: formData.description.trim(),
      };

      const res = await fetch("http://localhost:5000/api/snippets", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(snippetData),
      });

      const data = await res.json();

      setSnippets((currentSnippets) => [data, ...currentSnippets]);
    } catch (error) {
      console.log("Error adding snippet:", error);
    }
  };

  const handleDeleteSnippet = async (snippetId) => {
    try {
      await fetch(`http://localhost:5000/api/snippets/${snippetId}`, {
        method: "DELETE",
      });

      setSnippets((currentSnippets) =>
        currentSnippets.filter((snippet) => snippet._id !== snippetId)
      );
    } catch (error) {
      console.log("Error deleting snippet:", error);
    }
  };

  const handleCopyCode = async (snippet) => {
    await navigator.clipboard.writeText(snippet.code);
    setCopiedId(snippet._id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-transparent px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
              DEVCOLLAB / SNIPPETS
            </p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Code Snippets
            </h1>
            <p className="mt-2 max-w-2xl text-xs text-slate-400">
              Keep reusable code, commands, notes, and useful file references in
              one personal workspace.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 select-none">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0e1017] px-5 py-3.5 shadow-md">
              <p className="text-2xl font-bold text-white">{snippets.length}</p>
              <p className="text-xs text-slate-500 font-medium">Saved items</p>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-[#0e1017] px-5 py-3.5 shadow-md">
              <p className="text-2xl font-bold text-white">
                {languages.length}
              </p>
              <p className="text-xs text-slate-500 font-medium">Categories</p>
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
          <aside className="xl:sticky xl:top-24 xl:self-start">
            <SnippetForm onAddSnippet={handleAddSnippet} />
          </aside>

          <section className="space-y-5">
            <SnippetSearch
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              languageFilter={languageFilter}
              setLanguageFilter={setLanguageFilter}
              languages={languages}
            />

            {hasNoFilteredResults ? (
              <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.08] bg-[#0e1017] p-8 text-center shadow-lg">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  {hasNoSnippets ? <BookOpen size={28} /> : <Code2 size={28} />}
                </div>
                <h2 className="text-sm font-bold text-white uppercase tracking-wider">{emptyTitle}</h2>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-400">
                  {emptyMessage}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {filteredSnippets.map((snippet) => (
                  <SnippetCard
                    key={snippet._id}
                    snippet={snippet}
                    onDeleteSnippet={handleDeleteSnippet}
                    onCopyCode={handleCopyCode}
                    isCopied={copiedId === snippet._id}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}