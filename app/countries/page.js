/**
 * Countries Listing Page (app/countries/page.js)
 *
 * Displays a searchable grid of all countries fetched from the
 * REST Countries API (/all endpoint).
 * Each country card shows: flag, name, capital, region, population.
 * Clicking a card navigates to /countries/[name] for full details.
 *
 * "use client" is required for useState, useEffect, and the search input.
 */
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link"; // Next.js client-side navigation
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import { fetchCountries } from "../../lib/api"; // fetches all countries from REST Countries API

const CountriesPage = () => {
  // ── State ──
  const [countries, setCountries] = useState([]);   // all country data from API
  const [loading, setLoading] = useState(true);      // loading flag
  const [searchTerm, setSearchTerm] = useState("");  // user's search query

  /**
   * On component mount, call fetchCountries() from api.js
   * to load all countries and store them in state.
   */
  useEffect(() => {
    const loadCountries = async () => {
      try {
        const res = await fetchCountries();
        setCountries(res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false); // stop loading whether success or failure
      }
    };
    loadCountries();
  }, []);

  /**
   * Filter the countries array based on the search term.
   * Matches against the country's common name (case-insensitive).
   */
  const filteredCountries = Array.isArray(countries)
    ? countries.filter((c) =>
      c.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <Navbar />

      {/* ── Hero / Search Section ── */}
      <section className="pt-28 pb-10 flex flex-col items-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          Explore Countries
        </h1>
        <p className="text-gray-500 max-w-lg">
          Discover detailed information about every country in the world
        </p>
        {/* Search input – filters countries in real time */}
        <input
          type="text"
          placeholder="Search countries..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mt-6 w-full max-w-md border rounded-full px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
        />
      </section>

      {/* ── Country Grid ── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        {loading ? (
          /* Show loading text while fetching */
          <p className="text-center text-gray-500 animate-pulse">Loading countries…</p>
        ) : filteredCountries.length === 0 ? (
          /* Show message when search returns no results */
          <p className="text-center text-gray-400">No countries found.</p>
        ) : (
          /* Responsive grid of country cards */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredCountries.map((country) => (
              /* Each card is a Link that navigates to the country detail page */
              <Link
                key={country.cca3}
                href={`/countries/${encodeURIComponent(country.name.common)}`}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
              >
                {/* Country flag image */}
                {country.flags?.png && (
                  <img
                    src={country.flags.png}
                    alt={`${country.name.common} flag`}
                    className="w-full h-36 object-cover"
                  />
                )}
                {/* Country info */}
                <div className="p-4">
                  <h2 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                    {country.name.common}
                  </h2>
                  <p className="text-sm text-gray-500">
                    Capital: {country.capital?.[0] || "N/A"}
                  </p>
                  <p className="text-sm text-gray-500">
                    Region: {country.region}
                  </p>
                  {/* Population (formatted with commas) */}
                  {country.population && (
                    <p className="text-xs text-gray-400 mt-1">
                      Pop: {country.population.toLocaleString()}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
};

export default CountriesPage;
