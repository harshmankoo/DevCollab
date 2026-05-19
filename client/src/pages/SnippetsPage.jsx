import { useState } from "react";
import { BookOpen, Code2 } from "lucide-react";
import SnippetCard from "../components/Snippets/SnippetCard";
import SnippetForm from "../components/Snippets/SnippetForm";
import SnippetSearch from "../components/Snippets/SnippetSearch";

function getToday() {
  return new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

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
    const title = snippet.title.toLowerCase();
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
  // These state values are the data that can change while the page is open.
  const [snippets, setSnippets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [languageFilter, setLanguageFilter] = useState("all");
  const [copiedId, setCopiedId] = useState(null);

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
    ? "Add your first code snippet or select a local file to start building your personal library."
    : "Try another search term or switch the filter back to all languages.";

  const handleAddSnippet = (formData) => {
    const createdAt = getToday();
    const newItems = [];

    // A form can create a code snippet, a file snippet, or both.
    if (formData.code.trim()) {
      const codeSnippet = {
        id: crypto.randomUUID(),
        type: "code",
        title: formData.title.trim(),
        language: formData.language.trim() || "Plain Text",
        description: formData.description.trim(),
        code: formData.code.trim(),
        createdAt,
      };

      newItems.push(codeSnippet);
    }

    if (formData.file) {
      const fileSnippet = {
        id: crypto.randomUUID(),
        type: "file",
        title: formData.title.trim(),
        language: "File",
        description: formData.description.trim(),
        fileName: formData.file.name,
        fileType: formData.file.type,
        fileSize: formData.file.size,
        createdAt,
      };

      newItems.push(fileSnippet);
    }

    setSnippets((currentSnippets) => {
      return [...newItems, ...currentSnippets];
    });
  };

  const handleDeleteSnippet = (snippetId) => {
    setSnippets((currentSnippets) => {
      return currentSnippets.filter((snippet) => snippet.id !== snippetId);
    });
  };

  const handleCopyCode = async (snippet) => {
    await navigator.clipboard.writeText(snippet.code);
    setCopiedId(snippet.id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-400">
              DEVCOLLAB / SNIPPETS
            </p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-white md:text-4xl">
              Code Snippets
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">
              Keep reusable code, commands, notes, and useful file references in
              one personal workspace.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3">
              <p className="text-2xl font-bold text-white">{snippets.length}</p>
              <p className="text-xs text-gray-500">Saved items</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#111827] px-4 py-3">
              <p className="text-2xl font-bold text-white">
                {languages.length}
              </p>
              <p className="text-xs text-gray-500">Categories</p>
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
              <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#111827] p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                  {hasNoSnippets ? <BookOpen size={28} /> : <Code2 size={28} />}
                </div>
                <h2 className="text-lg font-bold text-white">{emptyTitle}</h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-gray-400">
                  {emptyMessage}
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                {filteredSnippets.map((snippet) => (
                  <SnippetCard
                    key={snippet.id}
                    snippet={snippet}
                    onDeleteSnippet={handleDeleteSnippet}
                    onCopyCode={handleCopyCode}
                    isCopied={copiedId === snippet.id}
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
