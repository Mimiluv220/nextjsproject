/**
 * SearchBar Component (app/Component/Searchbar.jsx)
 *
 * A pill-shaped search bar displayed on the home page hero section.
 * Has a search icon, text input, and a gradient search button.
 * Currently logs the query to the console – can be connected
 * to navigation or API calls in the future.
 *
 * "use client" is needed because we use useState for the input value.
 */
"use client";

import { useState } from "react";
import { Search } from "lucide-react"; // search icon

export default function SearchBar() {
  // Track the current value of the search input
  const [query, setQuery] = useState("");

  /**
   * handleSearch – called when the user clicks the search button.
   * Currently just logs the query; can be extended to navigate
   * to the countries page or filter results.
   */
  const handleSearch = () => {
    console.log("Searching for:", query);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Pill-shaped container with backdrop blur effect */}
      <div className="flex items-center bg-white/80 backdrop-blur-md shadow-lg rounded-full overflow-hidden border border-gray-200">
        {/* Left side: search icon + text input */}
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

        {/* Right side: gradient search button */}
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