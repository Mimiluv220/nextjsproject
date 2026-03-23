/**
 * Footer Component (app/Component/Footer.jsx)
 *
 * Site-wide footer displayed at the bottom of every page.
 * Contains four columns:
 *  1. Brand logo + tagline
 *  2. Explore links (Countries, Attractions, Weather, Currency)
 *  3. Regions list (Europe, Asia, Americas, Africa, Oceania)
 *  4. Contact info (location, WhatsApp, phone, email)
 *
 * "use client" is needed for the Link component usage.
 */
"use client";
import React from "react";
import Link from "next/link"; // Next.js client-side navigation

const Footer = () => {
  return (
    <div className="bg-[#0D57A1] text-white py-10">
      {/* ── Main Footer Content (4-column grid on desktop) ── */}
      <div className="border-b p-3 grid lg:grid-cols-2">
        {/* Left half: Brand + Explore links */}
        <div className="grid lg:grid-cols-2">
          {/* ── Brand Section ── */}
          <div>
            {/* Logo icon + brand name */}
            <div className="flex gap-2 items-center">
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
              <span>Wanderlust</span>
            </div>
            {/* Short tagline describing the app */}
            <p className="mt-2 mr-3 text-sm text-[#EBEEE9] w-[260px]">
              Your gateway to exploring the world. Discover countries,
              attractions, and plan your next adventure.
            </p>
          </div>

          {/* ── Explore Links ── */}
          <div>
            <h3 className="text-lg font-bold mb-2">Explore</h3>
            <div className="flex-col flex gap-1 text-sm text-[#EBEEE9]">
              <Link href="/">Countries</Link>
              <Link href="#about">Attractions</Link>
              <Link href="#services">Weather</Link>
              <Link href="#whyus">Currency</Link>
            </div>
          </div>
        </div>

        {/* Right half: Regions + Contacts */}
        <div className="grid lg:grid-cols-2">
          {/* ── Regions List ── */}
          <div>
            <h3 className="text-lg font-bold mb-2">Regions</h3>
            <div className="flex-col flex gap-1 text-sm text-[#EBEEE9]">
              <p>Europe</p>
              <p>Asia</p>
              <p>Americas</p>
              <p>Africa</p>
              <p>Oceania</p>
            </div>
          </div>

          {/* ── Contact Information ── */}
          <div>
            <h3 className="text-lg font-bold mb-2">CONTACTS</h3>
            <div className="flex-col flex gap-1 text-sm text-[#EBEEE9]">
              {/* Location */}
              <p className="flex items-start gap-2">
                <span className="text-[#F5C007]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin text-secondary mt-0.5 shrink-0"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </span>
                <span>Worldwide</span>
              </p>
              {/* WhatsApp link */}
              <p className="flex items-start gap-2">
                <span className="text-[#F5C007]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square text-secondary mt-0.5 shrink-0"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                </span>
                <span><Link href="https://wa.me/2347034339874">+234 7034339874</Link></span>
              </p>
              {/* Phone number */}
              <p className="flex items-start gap-2">
                <span className="text-[#F5C007]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone text-secondary shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </span>
                <span><Link href="tel:+2347034339874">+234 7034339874</Link></span>
              </p>
              {/* Email */}
              <p className="flex items-start gap-2">
                <span className="text-[#F5C007]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail text-secondary mt-0.5 shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </span>
                <span><Link href="mailto:millicentekeke25@gmail.com">millicentekeke25@gmail.com</Link></span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Copyright Bar ── */}
      <div className="container mx-auto px-4">
        <p className="text-center">© 2026 Wanderlust. Explore the world with curiosity</p>
      </div>
    </div>
  );
};

export default Footer;
