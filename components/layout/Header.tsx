
"use client";

import { useState } from "react";
import Link from "next/link";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "School Life", href: "/school-life" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

function SchoolCrest() {
  return (
    <svg
      viewBox="0 0 64 72"
      className="h-12 w-11 shrink-0 sm:h-14 sm:w-12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 2L58 11V34C58 50 47 62 32 69C17 62 6 50 6 34V11L32 2Z"
        fill="#005B3B"
      />
      <path
        d="M32 7L53 14V34C53 47 44 57 32 63C20 57 11 47 11 34V14L32 7Z"
        fill="#FFCC24"
      />
      <path
        d="M32 11L49 17V34C49 44 42 53 32 58C22 53 15 44 15 34V17L32 11Z"
        fill="#005B3B"
      />
      <path
        d="M20 27C24 24 28 24 32 27C36 24 40 24 44 27V42C40 39 36 39 32 42C28 39 24 39 20 42V27Z"
        fill="#FFFFFF"
      />
      <path d="M32 27V42" stroke="#FFCC24" strokeWidth="1.5" />
      <path
        d="M24 19H40"
        stroke="#FFCC24"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M27 48H37"
        stroke="#FFCC24"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="relative z-50 w-full bg-white shadow-sm">
      {/* Announcement bar */}
      <div className="bg-forest text-white">
        <div className="container-width flex min-h-8 items-center justify-between gap-3 text-[10px] sm:text-xs">
          <p className="font-medium">
            Welcome to Wellspring Schools!
          </p>

          <p className="hidden font-medium text-gold sm:block">
            Nursery · Primary · Secondary
          </p>
        </div>
      </div>

      {/* Main header */}
      <div className="container-width flex min-h-[76px] items-center justify-between gap-4 py-3">
        {/* School identity */}
        <Link
          href="/"
          onClick={closeMenu}
          aria-label="Wellspring Schools home"
          className="flex shrink-0 items-center gap-2"
        >
          <SchoolCrest />

          <span className="flex flex-col">
            <span className="font-serif text-base font-bold leading-tight text-forest sm:text-lg">
              Wellspring
            </span>
            <span className="font-serif text-sm font-semibold leading-tight text-forest sm:text-base">
              Schools
            </span>
            <span className="mt-1 text-[7px] font-bold uppercase tracking-[0.12em] text-forest-dark sm:text-[8px]">
              Nurturing Minds, Shaping Tomorrow
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 xl:flex"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-semibold text-charcoal transition-colors hover:text-forest"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop admissions button */}
        <Link
          href="/admissions"
          className="hidden shrink-0 items-center justify-center rounded-md bg-gold px-4 py-3 text-xs font-bold text-charcoal shadow-sm transition-colors hover:bg-forest hover:text-white xl:inline-flex"
        >
          Enquire Now
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border text-forest transition-colors hover:bg-pale-green xl:hidden"
        >
          <span className="text-2xl leading-none" aria-hidden="true">
            {isMenuOpen ? "×" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-navigation"
        className={`absolute left-0 top-full w-full border-t border-border bg-white shadow-lg transition-[opacity,visibility] duration-200 xl:hidden ${
          isMenuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
          className="container-width flex flex-col py-3"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="border-b border-border py-3 text-sm font-semibold text-charcoal transition-colors hover:text-forest"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/admissions"
            onClick={closeMenu}
            tabIndex={isMenuOpen ? 0 : -1}
            className="mt-4 rounded-md bg-gold px-5 py-3 text-center text-sm font-bold text-charcoal transition-colors hover:bg-forest hover:text-white"
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
