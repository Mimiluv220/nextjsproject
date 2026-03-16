/**
 * Currency Converter Page (app/currency/page.js)
 *
 * A simple page that wraps the CurrencyCard component,
 * which handles the actual conversion logic via the
 * exchangerate.host API.
 *
 * "use client" is needed because CurrencyCard uses hooks.
 */
"use client";
import React from "react";
import CurrencyCard from "../Component/CurrencyCard"; // currency converter component
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

const CurrencyPage = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
        {/* ── Page Header ── */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
            Currency Converter
          </h1>
          <p className="text-gray-500 mt-3">
            Convert between world currencies instantly
          </p>
        </div>

        {/* ── Currency Converter Card ── */}
        {/* The CurrencyCard component contains the amount input,
            currency selectors, swap button, and converted result. */}
        <CurrencyCard />
      </main>
      <Footer />
    </>
  );
};

export default CurrencyPage;
