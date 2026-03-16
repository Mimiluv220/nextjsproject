/**
 * Navbar Component (app/Component/Navbar.jsx)
 *
 * Fixed top navigation bar for the Wanderlust app.
 * Shows the logo + brand name on the left, and navigation links on the right.
 * On smaller screens (below lg breakpoint), links are hidden and a
 * hamburger menu icon is shown instead.
 *
 * "use client" is needed because we use client-side components.
 */
"use client";
import React from "react";
import { Menu } from "lucide-react"; // hamburger menu icon
import Link from "next/link"; // Next.js client-side navigation

export default function Navbar() {
  return (
    <nav className="fixed z-10 top-0 bg-white/80 w-full flex justify-between p-3 items-center">
      {/* ── Logo & Brand Name ── */}
      <div className="flex gap-2 items-center">
        {/* Plane icon inside a blue rounded square */}
        <div className="text-white p-3 w-10 h-10 flex items-center justify-center mb-2 shadow-lg rounded-xl bg-[blue]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-plane w-5 h-5 text-primary-foreground"
          >
            <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path>
          </svg>
        </div>
        {/* Brand name */}
        <span>Wanderlust</span>
      </div>

      {/* ── Desktop Navigation Links ── */}
      {/* Hidden on small screens, visible on lg and above */}
      <div className="hidden lg:flex gap-[15px]">
        <Link href="/">Home</Link>
        <Link href="/countries">Countries</Link>
        <Link href="/attraction">Attractions</Link>
        <Link href="/weather">Weather</Link>
        <Link href="/currency">Currency</Link>
      </div>

      {/* ── Mobile Hamburger Menu ── */}
      {/* Shown only on small screens (below lg breakpoint) */}
      <div className="lg:hidden flex">
        <Menu size={28} />
      </div>
    </nav>
  );
}