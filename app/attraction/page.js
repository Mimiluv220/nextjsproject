/**
 * Attractions Page (app/attraction/page.js)
 *
 * Displays a searchable, filterable grid of world-famous
 * tourist attractions from the curated ATTRACTIONS_DATA array.
 *
 * Features:
 *  - Text search by name, country, or city
 *  - Region filter tabs (All, Europe, Asia, etc.)
 *  - Cards with image, star rating, location, and description
 *
 * "use client" is needed for interactive search and filter state.
 */
"use client";
import React, { useState } from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import { ATTRACTIONS_DATA } from "../../lib/api"; // curated attractions from api.js
import { MapPin, Star, Search } from "lucide-react"; // icons

// Build a list of unique regions from the data for the filter tabs
// Starts with "All" so users can reset the filter
const regions = ["All", ...new Set(ATTRACTIONS_DATA.map((a) => a.region))];

export default function AttractionsPage() {
  // ── State ──
  const [searchTerm, setSearchTerm] = useState("");     // text search input
  const [activeRegion, setActiveRegion] = useState("All"); // selected region filter

  /**
   * Filter attractions based on both search text and region tab.
   * Search matches against name, country, or city (case-insensitive).
   */
  const filtered = ATTRACTIONS_DATA.filter((a) => {
    const matchSearch =
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchRegion = activeRegion === "All" || a.region === activeRegion;
    return matchSearch && matchRegion;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Navbar />

      {/* ── Hero / Search Section ── */}
      <section className="pt-28 pb-10 flex flex-col items-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          Travel Attractions
        </h1>
        <p className="text-gray-500 max-w-lg">
          Explore world-famous landmarks and hidden gems across the globe
        </p>

        {/* Search input */}
        <div className="mt-6 w-full max-w-md flex items-center bg-white shadow-md rounded-full overflow-hidden border border-gray-200">
          <div className="flex items-center flex-1 px-5 py-3">
            <Search className="text-gray-400 mr-3" size={20} />
            <input
              type="text"
              placeholder="Search attractions…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
            />
          </div>
        </div>

        {/* ── Region Filter Tabs ── */}
        {/* Clicking a tab sets activeRegion, which filters the cards below */}
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {regions.map((r) => (
            <button
              key={r}
              onClick={() => setActiveRegion(r)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${activeRegion === r
                  ? "bg-orange-500 text-white shadow"           // active style
                  : "bg-white text-gray-600 border hover:bg-orange-50" // inactive style
                }`}
            >
              {r}
            </button>
          ))}
        </div>
      </section>

      {/* ── Attraction Cards Grid ── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {filtered.length === 0 ? (
          /* Show message when no attractions match the filters */
          <p className="text-center text-gray-400 mt-10">No attractions found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((att) => (
              <div
                key={att.id}
                className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
              >
                {/* Image container with zoom-on-hover effect */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={att.image}
                    alt={att.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Star rating badge – positioned top-right */}
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    {att.rating}
                  </span>
                </div>
                {/* Attraction details */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {att.name}
                  </h3>
                  {/* Location with map pin icon */}
                  <p className="flex items-center gap-1 text-sm text-orange-500 mb-3">
                    <MapPin size={14} />
                    {att.city}, {att.country}
                  </p>
                  {/* Short description text */}
                  <p className="text-sm text-gray-500 leading-relaxed">
                    {att.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
