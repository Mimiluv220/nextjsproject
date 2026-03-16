/**
 * Root Layout (app/layout.js)
 *
 * This is the top-level layout that wraps every page in the app.
 * It sets up:
 *  - Google Fonts (Geist Sans & Geist Mono) as CSS custom properties
 *  - Global CSS import (globals.css with Tailwind)
 *  - HTML metadata (page title and description)
 *  - The <html> and <body> tags shared across all routes
 */
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Load Geist Sans font and assign it to a CSS variable
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Load Geist Mono font and assign it to a CSS variable
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Page-level metadata used by Next.js for <title> and <meta description>
export const metadata = {
  title: "Wanderlust – Global Travel & Tourism Explorer",
  description:
    "Explore countries, tourist attractions, weather forecasts, and currency conversion – all in one place.",
};

/**
 * RootLayout – wraps every page with the shared HTML structure.
 * The {children} prop is whatever page component matches the current route.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
