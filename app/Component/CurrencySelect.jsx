/**
 * CurrencySelect Component (app/Component/CurrencySelect.jsx)
 *
 * A reusable dropdown selector for picking a currency code.
 * Used inside CurrencyCard for both the "from" and "to" selectors.
 *
 * Props:
 *  - value    : the currently selected currency code (e.g. "USD")
 *  - onChange  : callback function called with the new currency code
 *
 * "use client" is needed because this is used inside a client component.
 */
"use client";
import React from "react";

const CurrencySelect = ({ value, onChange }) => {
  // List of supported currency codes
  const currencies = [
    "USD", // US Dollar
    "EUR", // Euro
    "GBP", // British Pound
    "NGN", // Nigerian Naira
    "CAD", // Canadian Dollar
    "AUD", // Australian Dollar
    "JPY", // Japanese Yen
    "CNY", // Chinese Yuan
    "INR", // Indian Rupee
    "ZAR", // South African Rand
  ];

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)} // pass selected value to parent
      className="flex-1 border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {/* Render an <option> for each supported currency */}
      {currencies.map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>
  );
};

export default CurrencySelect;
