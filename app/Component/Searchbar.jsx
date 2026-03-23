/**
 * SearchBar Component (app/Component/Searchbar.jsx)
 *
 * A pill-shaped search bar with live autocomplete suggestions.
 * Fetches all country names on mount and filters them as the user types.
 * Clicking a suggestion or pressing Enter navigates to /countries/[name].
 *
 * "use client" is needed because we use useState, useEffect, useRef, and useRouter.
 */
"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { fetchCountries } from "../../lib/api";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [allCountries, setAllCountries] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const router = useRouter();
  const wrapperRef = useRef(null);

  // Fetch all country names once on mount
  useEffect(() => {
    const load = async () => {
      const data = await fetchCountries();
      // Extract just the common names and sort alphabetically
      const names = data
        .map((c) => c.name?.common)
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b));
      setAllCountries(names);
    };
    load();
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter suggestions whenever the query changes
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setActiveIndex(-1);

    if (value.trim().length === 0) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const filtered = allCountries
      .filter((name) => name.toLowerCase().includes(value.toLowerCase()))
      .slice(0, 8); // limit to 8 suggestions

    setSuggestions(filtered);
    setShowSuggestions(filtered.length > 0);
  };

  // Navigate to the country detail page
  const navigateToCountry = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setShowSuggestions(false);
    router.push(`/countries/${encodeURIComponent(trimmed)}`);
  };

  // Handle keyboard navigation (Arrow keys + Enter + Escape)
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && activeIndex < suggestions.length) {
        navigateToCountry(suggestions[activeIndex]);
      } else {
        navigateToCountry(query);
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto" ref={wrapperRef}>
      {/* Pill-shaped container */}
      <div className="relative">
        <div className="flex items-center bg-white/80 backdrop-blur-md shadow-lg rounded-full overflow-hidden border border-gray-200">
          {/* Left side: search icon + text input */}
          <div className="flex items-center flex-1 px-6 py-4">
            <Search className="text-gray-400 mr-3" size={20} />
            <input
              type="text"
              placeholder="Search a country..."
              value={query}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggestions(true);
              }}
              className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* Right side: gradient search button */}
          <button
            onClick={() => navigateToCountry(query)}
            className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-semibold rounded-full hover:scale-105 transition-transform duration-200"
          >
            Search
          </button>
        </div>

        {/* Suggestions dropdown */}
        {showSuggestions && (
          <ul className="absolute z-50 w-full mt-2 bg-white/95 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl overflow-hidden max-h-72 overflow-y-auto">
            {suggestions.map((name, index) => (
              <li
                key={name}
                onClick={() => navigateToCountry(name)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex items-center gap-3 px-6 py-3 cursor-pointer transition-colors duration-150 ${index === activeIndex
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-700 hover:bg-gray-50"
                  }`}
              >
                <Search size={14} className="text-gray-400 shrink-0" />
                <span>
                  {/* Highlight the matching part of the name */}
                  {highlightMatch(name, query)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * highlightMatch – bolds the part of the text that matches the query.
 */
function highlightMatch(text, query) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;

  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + query.length);
  const after = text.slice(idx + query.length);

  return (
    <>
      {before}
      <span className="font-bold text-indigo-600">{match}</span>
      {after}
    </>
  );
}