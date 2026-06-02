import { Search } from "lucide-react";

export default function SnippetSearch({
  searchTerm,
  setSearchTerm,
  languageFilter,
  setLanguageFilter,
  languages,
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-white/[0.08] bg-[#0e1017] p-4 md:grid-cols-[1fr_220px] shadow-lg">
      <label className="relative block">
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by title or language..."
          className="h-11 w-full rounded-lg border border-white/[0.08] bg-[#090a0f] pl-11 pr-4 text-xs text-white placeholder-slate-700 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50"
        />
      </label>

      <select
        value={languageFilter}
        onChange={(event) => setLanguageFilter(event.target.value)}
        className="h-11 rounded-lg border border-white/[0.08] bg-[#090a0f] px-4 text-xs text-slate-300 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 cursor-pointer"
      >
        <option value="all">All languages</option>
        {languages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>
    </div>
  );
}
