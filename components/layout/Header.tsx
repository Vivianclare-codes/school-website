
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SchoolCrest from "@/components/ui/SchoolCrest";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "School Life", href: "/school-life" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header className="relative z-50 w-full bg-white shadow-sm">
      {/* Announcement bar */}
      <div className="bg-forest text-white">
        <div className="container-width flex min-h-8 items-center justify-between gap-3 text-xs sm:text-sm">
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
            <span className="font-serif text-base font-semibold leading-tight text-forest">
              Schools
            </span>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest-dark sm:text-[10px]">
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
              className="whitespace-nowrap text-sm font-semibold text-charcoal transition-colors hover:text-forest"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop admissions button */}
        <Link
          href="/admissions"
          className="hidden min-h-11 shrink-0 items-center justify-center rounded-md bg-gold px-4 py-3 text-sm font-bold text-charcoal shadow-sm transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-forest hover:text-white xl:inline-flex"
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

      {/* Mobile navigation backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        tabIndex={isMenuOpen ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 z-[60] h-dvh w-full bg-black/35 backdrop-blur-[1px] transition-opacity duration-300 xl:hidden ${
          isMenuOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile navigation drawer */}
      <div
        id="mobile-navigation"
        className={`fixed right-0 top-0 z-[70] flex h-dvh w-[82vw] max-w-[380px] flex-col border-l border-border bg-white shadow-2xl transition-transform duration-300 ease-out xl:hidden ${
          isMenuOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >
        <div className="flex min-h-[76px] items-center justify-between border-b border-border px-5">
          <span className="font-serif text-lg font-bold text-forest">Menu</span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-2xl leading-none text-forest transition-colors hover:bg-pale-green"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
          className="flex flex-1 flex-col overflow-y-auto px-5 py-4"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="border-b border-border py-3.5 text-base font-semibold text-charcoal transition-[color,transform] duration-200 hover:translate-x-1 hover:text-forest"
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
