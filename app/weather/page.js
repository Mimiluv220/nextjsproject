/**
 * Weather Page (app/weather/page.js)
 *
 * Lets users search for a city and see:
 *   - Current weather: temperature, description, humidity, wind, visibility
 *   - 5-day forecast: one card per day with icon + temp
 *
 * Data comes from the OpenWeather API (requires API key in .env.local).
 * "use client" is needed for hooks and interactivity.
 */
"use client";
import React, { useState } from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import { fetchWeather, fetchForecast } from "../../lib/api"; // API helpers
import {
    Search,
    Thermometer,
    Droplets,
    Wind,
    Eye,
    CloudRain,
    Sun,
    Cloud,
    CloudSnow,
    CloudLightning,
    CloudDrizzle,
} from "lucide-react"; // weather-related icons

/**
 * WeatherIcon – maps an OpenWeather "main" condition string
 * (e.g. "Rain", "Clear", "Snow") to a matching Lucide icon.
 */
function WeatherIcon({ main, size = 48, className = "" }) {
    const props = { size, className };
    switch (main) {
        case "Thunderstorm":
            return <CloudLightning {...props} />;
        case "Drizzle":
            return <CloudDrizzle {...props} />;
        case "Rain":
            return <CloudRain {...props} />;
        case "Snow":
            return <CloudSnow {...props} />;
        case "Clear":
            return <Sun {...props} />;
        default:
            return <Cloud {...props} />;
    }
}

/**
 * groupByDay(list)
 * The /forecast endpoint returns data in 3-hour intervals.
 * This function groups entries by date, picks the middle entry
 * for each day (roughly midday), and returns up to 5 future days.
 *
 * @param  {Array} list – the `list` array from the forecast response
 * @returns {Array}      – one entry per day with a `date` property added
 */
function groupByDay(list) {
    const days = {};

    // Group forecast entries by their date string
    list.forEach((item) => {
        const date = item.dt_txt.split(" ")[0]; // "2026-03-05 12:00:00" → "2026-03-05"
        if (!days[date]) days[date] = [];
        days[date].push(item);
    });

    // Filter out today, then take the middle entry of each remaining day
    const today = new Date().toISOString().split("T")[0];
    return Object.entries(days)
        .filter(([d]) => d !== today) // skip today
        .slice(0, 5) // max 5 days
        .map(([date, entries]) => ({
            date,
            ...entries[Math.floor(entries.length / 2)], // pick midday entry
        }));
}

export default function WeatherPage() {
    // ── State ──
    const [city, setCity] = useState("");        // search input value
    const [weather, setWeather] = useState(null); // current weather data
    const [forecast, setForecast] = useState([]); // 5-day forecast array
    const [loading, setLoading] = useState(false); // loading spinner flag
    const [error, setError] = useState("");        // error message

    /**
     * handleSearch – called when the user submits the search form.
     * Fetches both current weather and forecast in parallel.
     */
    const handleSearch = async (e) => {
        e.preventDefault(); // prevent page reload on form submit
        if (!city.trim()) return; // do nothing if input is empty
        setLoading(true);
        setError("");
        setWeather(null);
        setForecast([]);

        // Fetch current weather and forecast simultaneously
        const [w, f] = await Promise.all([fetchWeather(city), fetchForecast(city)]);

        if (!w) {
            // If weather data is null, the city wasn't found or API key is missing
            setError("City not found or API key missing. Please check your .env.local file.");
        } else {
            setWeather(w);
            if (f?.list) setForecast(groupByDay(f.list)); // group forecast by day
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-sky-100 to-blue-50">
            <Navbar />

            {/* ── Hero / Search Section ── */}
            <section className="pt-28 pb-12 flex flex-col items-center text-center px-4">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    Weather Forecast
                </h1>
                <p className="text-gray-500 max-w-lg">
                    Search any city to get real-time weather conditions and a 5-day
                    forecast.
                </p>

                {/* Search form – pill-shaped input with a submit button */}
                <form
                    onSubmit={handleSearch}
                    className="mt-8 w-full max-w-md flex items-center bg-white shadow-lg rounded-full overflow-hidden border border-gray-200"
                >
                    <div className="flex items-center flex-1 px-5 py-3">
                        <Search className="text-gray-400 mr-3" size={20} />
                        <input
                            type="text"
                            placeholder="Enter a city name…"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
                        />
                    </div>
                    <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold rounded-full hover:scale-105 transition-transform duration-200"
                    >
                        Search
                    </button>
                </form>
            </section>

            {/* ── Results Section ── */}
            <section className="max-w-5xl mx-auto px-4 pb-20">
                {/* Loading indicator */}
                {loading && (
                    <p className="text-center text-gray-500 mt-10 animate-pulse">
                        Fetching weather data…
                    </p>
                )}

                {/* Error message */}
                {error && (
                    <p className="text-center text-red-500 mt-10">{error}</p>
                )}

                {/* ── Current Weather Card ── */}
                {/* Shown only when weather data has been fetched successfully */}
                {weather && (
                    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 mt-6">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            {/* Left side: weather icon + temperature */}
                            <div className="flex items-center gap-6">
                                <div className="bg-sky-100 rounded-2xl p-4">
                                    <WeatherIcon
                                        main={weather.weather[0].main}
                                        size={56}
                                        className="text-sky-600"
                                    />
                                </div>
                                <div>
                                    <h2 className="text-5xl font-bold text-gray-900">
                                        {Math.round(weather.main.temp)}°C
                                    </h2>
                                    <p className="capitalize text-gray-500 text-lg">
                                        {weather.weather[0].description}
                                    </p>
                                </div>
                            </div>

                            {/* Right side: city name + feels-like temperature */}
                            <div className="text-center md:text-right">
                                <h3 className="text-2xl font-semibold text-gray-800">
                                    {weather.name}, {weather.sys.country}
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Feels like {Math.round(weather.main.feels_like)}°C
                                </p>
                            </div>
                        </div>

                        {/* Stats row: min/max temp, humidity, wind speed, visibility */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                            {[
                                {
                                    icon: <Thermometer size={20} />,
                                    label: "Min / Max",
                                    value: `${Math.round(weather.main.temp_min)}° / ${Math.round(weather.main.temp_max)}°`,
                                },
                                {
                                    icon: <Droplets size={20} />,
                                    label: "Humidity",
                                    value: `${weather.main.humidity}%`,
                                },
                                {
                                    icon: <Wind size={20} />,
                                    label: "Wind",
                                    value: `${weather.wind.speed} m/s`,
                                },
                                {
                                    icon: <Eye size={20} />,
                                    label: "Visibility",
                                    value: `${(weather.visibility / 1000).toFixed(1)} km`,
                                },
                            ].map((s) => (
                                <div
                                    key={s.label}
                                    className="bg-gray-50 rounded-xl p-4 flex items-center gap-3"
                                >
                                    <span className="text-sky-500">{s.icon}</span>
                                    <div>
                                        <p className="text-xs text-gray-400">{s.label}</p>
                                        <p className="font-semibold text-gray-800">{s.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ── 5-Day Forecast Grid ── */}
                {/* Rendered only when forecast data is available */}
                {forecast.length > 0 && (
                    <div className="mt-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            5-Day Forecast
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {forecast.map((day) => (
                                <div
                                    key={day.date}
                                    className="bg-white/80 backdrop-blur-md rounded-xl shadow p-5 text-center hover:shadow-lg transition"
                                >
                                    {/* Day label e.g. "Wed, Mar 5" */}
                                    <p className="text-sm text-gray-400 mb-2">
                                        {new Date(day.date).toLocaleDateString("en-US", {
                                            weekday: "short",
                                            month: "short",
                                            day: "numeric",
                                        })}
                                    </p>
                                    {/* Weather icon for that day */}
                                    <WeatherIcon
                                        main={day.weather[0].main}
                                        size={36}
                                        className="mx-auto text-sky-500 mb-2"
                                    />
                                    {/* Temperature */}
                                    <p className="text-xl font-bold text-gray-800">
                                        {Math.round(day.main.temp)}°C
                                    </p>
                                    {/* Short description */}
                                    <p className="text-xs capitalize text-gray-400 mt-1">
                                        {day.weather[0].description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            <Footer />
        </div>
    );
}
