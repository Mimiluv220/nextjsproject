/**
 * CurrencyCard Component (app/Component/CurrencyCard.jsx)
 *
 * A self-contained currency converter widget.
 * Uses the exchangerate.host API to fetch real-time exchange rates.
 *
 * Features:
 *  - Amount input
 *  - "From" and "To" currency selectors (via CurrencySelect)
 *  - Swap button to quickly reverse the conversion
 *  - Live converted result display
 *
 * "use client" is needed for useState and useEffect hooks.
 */
"use client";
import React from "react";
import { useState, useEffect } from "react";
import CurrencySelect from "./CurrencySelect"; // dropdown selector component

const CurrencyCard = () => {
  // ── State ──
  const [amount, setAmount] = useState(1);       // amount to convert
  const [from, setFrom] = useState("USD");        // source currency code
  const [to, setTo] = useState("EUR");            // target currency code
  const [rate, setRate] = useState(null);          // current exchange rate
  const [loading, setLoading] = useState(false);   // loading indicator

  /**
   * Re-fetch the exchange rate whenever 'from' or 'to' currency changes.
   */
  useEffect(() => {
    fetchRate();
  }, [from, to]);

  /**
   * fetchRate – calls the exchangerate.host API to get the
   * conversion rate between the selected currencies.
   */
  const fetchRate = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.exchangerate.host/convert?from=${from}&to=${to}`
      );
      const data = await res.json();
      setRate(data.result); // the numeric conversion rate
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  /**
   * swapCurrencies – swaps the "from" and "to" currencies,
   * which triggers useEffect to re-fetch the new rate.
   */
  const swapCurrencies = () => {
    setFrom(to);
    setTo(from);
  };

  // Calculate the converted amount (formatted to 2 decimal places)
  const convertedAmount = rate ? (amount * rate).toFixed(2) : "0.00";

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
      {/* ── Amount Input ── */}
      <div className="mb-6">
        <label className="block text-gray-600 mb-2">Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full border rounded-xl p-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* ── Currency Selectors + Swap Button ── */}
      <div className="flex items-center gap-3 mb-6">
        {/* "From" currency dropdown */}
        <CurrencySelect value={from} onChange={setFrom} />

        {/* Swap button – reverses from/to currencies */}
        <button
          onClick={swapCurrencies}
          className="bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 transition"
        >
          ⇄
        </button>

        {/* "To" currency dropdown */}
        <CurrencySelect value={to} onChange={setTo} />
      </div>

      {/* ── Conversion Result ── */}
      <div className="bg-gray-100 rounded-xl p-6 text-center">
        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : (
          <>
            {/* Show the rate as "1 USD =" */}
            <p className="text-gray-500 text-sm">
              1 {from} =
            </p>
            {/* Converted amount in bold */}
            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              {convertedAmount} {to}
            </h2>
          </>
        )}
      </div>

      {/* Attribution text */}
      <p className="text-xs text-gray-400 mt-4 text-center">
        * Exchange rates provided by exchangerate.host
      </p>
    </div>
  );
};

export default CurrencyCard;