/**
 * Country Detail Page (app/countries/[name]/page.js)
 *
 * Dynamic route that shows full info for a single country.
 * The country name comes from the URL parameter [name].
 * Data is fetched via fetchCountryByName() from the REST Countries API.
 *
 * Displays: flag banner, official name, capital, region/subregion,
 * population, currencies, languages, timezones, and bordering countries.
 *
 * "use client" is needed for hooks (useParams, useState, useEffect).
 */
"use client";
import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation"; // access dynamic route params
import Link from "next/link";
import Navbar from "../../Component/Navbar";
import Footer from "../../Component/Footer";
import { fetchCountryByName } from "../../../lib/api"; // REST Countries API helper
import { ArrowLeft, Globe, MapPin, Users, Clock, Banknote, Languages } from "lucide-react";

export default function CountryDetailPage() {
    // Get the [name] parameter from the URL, e.g. /countries/Japan → name = "Japan"
    const params = useParams();

    // ── State ──
    const [country, setCountry] = useState(null); // country data object
    const [loading, setLoading] = useState(true);  // loading flag

    /**
     * Fetch the country data when the component mounts or the name changes.
     * decodeURIComponent handles names with special characters (e.g. "Côte d'Ivoire").
     */
    useEffect(() => {
        if (!params.name) return;
        (async () => {
            const data = await fetchCountryByName(decodeURIComponent(params.name));
            setCountry(data);
            setLoading(false);
        })();
    }, [params.name]);

    // ── Loading State ──
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500 animate-pulse text-lg">Loading country info…</p>
            </div>
        );
    }

    // ── Not Found State ──
    if (!country) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p className="text-red-500 text-lg">Country not found.</p>
                <Link href="/countries" className="text-blue-600 underline">
                    ← Back to Countries
                </Link>
            </div>
        );
    }

    // ── Derived Data ──
    // Format currencies: "US Dollar ($), Euro (€)"
    const currencies = country.currencies
        ? Object.values(country.currencies)
            .map((c) => `${c.name} (${c.symbol || ""})`)
            .join(", ")
        : "N/A";

    // Format languages: "English, French"
    const languages = country.languages
        ? Object.values(country.languages).join(", ")
        : "N/A";

    // Format timezones: "UTC+01:00, UTC+02:00"
    const timezones = country.timezones ? country.timezones.join(", ") : "N/A";

    // Border country codes: ["USA", "CAN", ...]
    const borders = country.borders || [];

    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
            <Navbar />

            <section className="max-w-4xl mx-auto px-4 pt-28 pb-20">
                {/* ── Back Navigation Link ── */}
                <Link
                    href="/countries"
                    className="inline-flex items-center gap-2 text-emerald-600 hover:underline mb-6"
                >
                    <ArrowLeft size={18} /> Back to Countries
                </Link>

                {/* ── Country Detail Card ── */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Flag banner – full-width SVG flag at the top */}
                    {country.flags?.svg && (
                        <img
                            src={country.flags.svg}
                            alt={`${country.name.common} flag`}
                            className="w-full h-56 object-cover"
                        />
                    )}

                    <div className="p-8">
                        {/* Country name (common + official) */}
                        <h1 className="text-4xl font-bold text-gray-900">
                            {country.name.common}
                        </h1>
                        <p className="text-gray-500 mb-6">
                            {country.name.official}
                        </p>

                        {/* ── Info Grid ── */}
                        {/* 2-column grid showing key country details with icons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {[
                                {
                                    icon: <MapPin size={20} />,
                                    label: "Capital",
                                    value: country.capital?.[0] || "N/A",
                                },
                                {
                                    icon: <Globe size={20} />,
                                    label: "Region",
                                    value: `${country.region}${country.subregion ? ` – ${country.subregion}` : ""}`,
                                },
                                {
                                    icon: <Users size={20} />,
                                    label: "Population",
                                    value: country.population?.toLocaleString() || "N/A",
                                },
                                {
                                    icon: <Banknote size={20} />,
                                    label: "Currencies",
                                    value: currencies,
                                },
                                {
                                    icon: <Languages size={20} />,
                                    label: "Languages",
                                    value: languages,
                                },
                                {
                                    icon: <Clock size={20} />,
                                    label: "Timezones",
                                    value: timezones,
                                },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="flex items-start gap-3 bg-gray-50 rounded-xl p-4"
                                >
                                    <span className="text-emerald-500 mt-0.5">{item.icon}</span>
                                    <div>
                                        <p className="text-xs text-gray-400">{item.label}</p>
                                        <p className="font-medium text-gray-800">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* ── Bordering Countries ── */}
                        {/* Shown only if the country has land borders */}
                        {borders.length > 0 && (
                            <div className="mt-8">
                                <h3 className="font-semibold text-gray-700 mb-2">
                                    Bordering Countries
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {borders.map((b) => (
                                        <span
                                            key={b}
                                            className="bg-emerald-100 text-emerald-700 text-sm px-3 py-1 rounded-full"
                                        >
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
