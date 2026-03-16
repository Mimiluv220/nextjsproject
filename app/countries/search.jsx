"use client";

import { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    console.log("Searching for:", query);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center bg-white/80 backdrop-blur-md shadow-lg rounded-full overflow-hidden border border-gray-200">

        {/* Left Icon + Input */}
        <div className="flex items-center flex-1 px-6 py-4">
          <Search className="text-gray-400 mr-3" size={20} />
          <input
            type="text"
            placeholder="Search a country or city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSearch}
          className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold rounded-full hover:scale-105 transition-transform duration-200"
        >
          Search countries or Capitals
        </button>
      </div>
    </div>
  );
}