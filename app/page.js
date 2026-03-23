/**
 * Home Page (app/page.js)
 *
 * This is the main landing page of the Wanderlust Travel Explorer.
 * It contains four sections:
 *   1. Hero banner with a search bar
 *   2. Quick-stat cards (Countries, Attractions, Weather, Currency)
 *   3. Featured Destinations – fetched live from REST Countries API
 *   4. Top Attractions – pulled from the curated ATTRACTIONS_DATA array
 *
 * "use client" is required because we use React hooks (useState, useEffect).
 */
"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link"; // Next.js client-side navigation
import SearchBar from "./Component/Searchbar";
import Navbar from "./Component/Navbar";
import Card1 from "./Component/Card1";
import Footer from "./Component/Footer";
import { ATTRACTIONS_DATA } from "../lib/api"; // curated attractions array from api.js
import { MapPin, Star, Globe, Cloud, ArrowRightLeft } from "lucide-react"; // icon components

// The four countries we want to showcase in the "Featured Destinations" section
const FEATURED_COUNTRIES = ["Japan", "Italy", "Brazil", "Australia"];

const Page = () => {
  // State to hold the fetched country data for the featured section
  const [countries, setCountries] = useState([]);

  /**
   * On mount, fetch each featured country from the REST Countries API
   * in parallel using Promise.all, then store results in state.
   */
  useEffect(() => {
    const load = async () => {
      try {
        const results = await Promise.all(
          FEATURED_COUNTRIES.map((name) =>
            fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
              .then((r) => r.json()) // parse JSON response
              .then((d) => d[0]) // API returns an array, take first match
          )
        );
        // Filter out any null/undefined results in case a request failed
        setCountries(results.filter(Boolean));
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, []); // empty dependency array = runs once on mount

  // Take only the first 3 attractions for the homepage preview
  const topAttractions = ATTRACTIONS_DATA.slice(0, 3);

  return (
    <div>
      {/* ── Navigation Bar ── */}
      <Navbar />

      {/* ── Hero Section ── */}
      {/* Full-screen section with a background image and the main search bar */}
      <section
        className="min-h-screen flex flex-col justify-center items-center"
        style={{ backgroundImage: "url(image/hero.jpg)" }}
      >
        <p className="text-center text-3xl mt-10 font-bold text-white">Explore the World</p>
        <h1 className="font-semibold text-white text-center text-lg mt-2">
          Discover countries, attractions, weather, and more – all in one place
        </h1>
        <SearchBar />
      </section>

      {/* ── Quick-Stat Cards Section ── */}
      {/* Four small info cards highlighting the main features of the app */}
      <section className="m-3 p-3 flex flex-col justify-center items-center">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Card1
            title="Countries"
            text="Explore 250+ countries"
            bgcolor="blue"
            img={<Globe className="w-7 h-7" />}
          />
          <Card1
            title="Attractions"
            text="Famous Landmarks"
            bgcolor="orange"
            img={<MapPin className="w-7 h-7" />}
          />
          <Card1
            title="Weather"
            text="Real-time forecast"
            bgcolor="blue"
            img={<Cloud className="w-7 h-7" />}
          />
          <Card1
            title="Currency"
            text="Convert currencies"
            bgcolor="green"
            img={<ArrowRightLeft className="w-7 h-7" />}
          />
        </div>
      </section>

      {/* ── Featured Destinations Section ── */}
      {/* Shows 4 country cards fetched live from the REST Countries API.
          While loading, 4 skeleton pulse placeholders are displayed.
          Each card links to the /countries/[name] detail page. */}
      <section className="m-3 p-3 flex flex-col justify-center items-center">
        <p className="text-[#115C2F] text-center">Featured Destinations</p>
        <h3 className="text-3xl font-bold text-center">
          Handpicked countries waiting for you to explore
        </h3>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {countries.length === 0
            ? /* Loading skeleton placeholders */
            Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-xl bg-gray-200 animate-pulse"
              />
            ))
            : /* Render country cards once data is loaded */
            countries.map((c) => (
              <Link
                key={c.cca3}
                href={`/countries/${encodeURIComponent(c.name.common)}`}
                className="group relative rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
              >
                {/* Country flag as background image */}
                <img
                  src={c.flags?.svg}
                  alt={c.name.common}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Dark gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                {/* Country name, region, population */}
                <div className="absolute bottom-0 p-4 text-white">
                  <h4 className="text-lg font-bold">{c.name.common}</h4>
                  <p className="text-sm opacity-80">{c.region}</p>
                  <p className="text-xs opacity-60">
                    Pop: {c.population?.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
        </div>
      </section>

      {/* ── Top Attractions Section ── */}
      {/* Displays the first 3 items from ATTRACTIONS_DATA (curated list).
          Each card shows an image, star rating badge, name, location, and description.
          Clicking a card navigates to the full /attraction page. */}
      <section id="services" className="bg-[#EBEEE9] px-8 py-20">
        <p className="text-[#115C2F] text-center">Top Attractions</p>
        <h3 className="text-3xl font-bold text-center">
          World-famous landmarks you must visit
        </h3>

        <div className="grid md:grid-cols-3 gap-10 mt-10">
          {topAttractions.map((att) => (
            <Link
              key={att.id}
              href="/attraction"
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              {/* Attraction image with zoom-on-hover effect */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={att.image}
                  alt={att.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Star rating badge in top-right corner */}
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  {att.rating}
                </span>
              </div>
              {/* Attraction details */}
              <div className="p-5">
                <h4 className="text-xl font-bold text-gray-900">{att.name}</h4>
                <p className="flex items-center gap-1 text-sm text-orange-500 mt-1">
                  <MapPin size={14} />
                  {att.city}, {att.country}
                </p>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed line-clamp-2">
                  {att.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <Footer />
    </div>
  );
};

export default Page;
