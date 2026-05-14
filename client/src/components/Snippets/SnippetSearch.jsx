import { Search } from "lucide-react";

export default function SnippetSearch({
  searchTerm,
  setSearchTerm,
  languageFilter,
  setLanguageFilter,
  languages,
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-white/10 bg-[#111827] p-4 md:grid-cols-[1fr_220px]">
      <label className="relative block">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search by title or language..."
          className="h-12 w-full rounded-xl border border-white/10 bg-[#0b0f17] pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-blue-400/60"
        />
      </label>

      <select
        value={languageFilter}
        onChange={(event) => setLanguageFilter(event.target.value)}
        className="h-12 rounded-xl border border-white/10 bg-[#0b0f17] px-4 text-sm text-gray-300 outline-none transition focus:border-blue-400/60"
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
