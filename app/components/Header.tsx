"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-black/10 bg-white" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-8">
        {/* Left: Menu */}
        <button
          className={`flex items-center gap-3 transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-black ${
            scrolled ? "text-ink" : "text-white"
          }`}
          aria-label="Open navigation menu"
        >
          <svg
            width="20"
            height="14"
            viewBox="0 0 20 14"
            fill="none"
            aria-hidden="true"
          >
            <line x1="0" y1="1" x2="20" y2="1" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1" />
            <line x1="0" y1="13" x2="20" y2="13" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="font-sans text-[11px] uppercase tracking-[0.2em]">
            Menu
          </span>
        </button>

        {/* Center: TOOLEX wordmark — always green on white, white over hero */}
        <span
          className={`font-sans text-sm font-medium uppercase tracking-[0.3em] transition-colors duration-300 ${
            scrolled ? "text-green" : "text-white"
          }`}
        >
          TOOLEX
        </span>

        {/* Right: utility nav */}
        <nav
          className={`flex items-center gap-6 transition-colors duration-300 ${
            scrolled ? "text-ink" : "text-white"
          }`}
          aria-label="Utility navigation"
        >
          <button
            className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.15em] focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
            aria-label="Search"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="5.5" cy="5.5" r="4.5" stroke="currentColor" strokeWidth="1" />
              <line x1="9.5" y1="9.5" x2="13" y2="13" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            className="hidden items-center gap-2 font-sans text-[11px] uppercase tracking-[0.15em] focus:outline-none focus-visible:ring-1 focus-visible:ring-black md:flex"
            aria-label="Store locator"
          >
            <svg width="10" height="14" viewBox="0 0 10 14" fill="none" aria-hidden="true">
              <path
                d="M5 1C2.79 1 1 2.79 1 5c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4z"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
              <circle cx="5" cy="5" r="1.5" stroke="currentColor" strokeWidth="1" fill="none" />
            </svg>
            <span>Store locator</span>
          </button>

          <button
            className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.15em] focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
            aria-label="Favourites"
          >
            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" aria-hidden="true">
              <path
                d="M7.5 12C7.5 12 1 8 1 4.5C1 2.57 2.57 1 4.5 1C5.72 1 6.8 1.64 7.5 2.6C8.2 1.64 9.28 1 10.5 1C12.43 1 14 2.57 14 4.5C14 8 7.5 12 7.5 12Z"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
              />
            </svg>
            <span className="hidden sm:inline">Favourites</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
