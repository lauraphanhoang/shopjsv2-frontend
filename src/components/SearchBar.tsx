"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchBar({
  onSearch,
  placeholder = "Rechercher des produits...",
  className = "",
}: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    onSearch(newQuery.trim());
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <div className={`relative ${className} h-full px-4 sm:px-2`}>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pr-10 transition-all duration-200 outline-none focus:ring-2 focus:ring-slate-300"
      />

      {query && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute top-1/2 right-2 h-6 w-6 -translate-y-1/2 font-bold text-slate-500 hover:text-slate-700"
        >
          ×
        </button>
      )}
    </div>
  );
}
