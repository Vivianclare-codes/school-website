
import Link from "next/link";
import SchoolCrest from "@/components/ui/SchoolCrest";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
];

const schoolLinks = [
  { label: "School Life", href: "/school-life" },
  { label: "News & Events", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest-deep text-white">
      <div className="container-width relative z-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-8 sm:gap-10 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr] lg:gap-12 lg:py-12">
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Wellspring Schools home"
              className="group inline-flex items-center gap-2"
            >
              <SchoolCrest className="h-10 w-9 shrink-0" />
              <span className="flex flex-col">
                <span className="font-serif text-lg font-bold leading-tight text-white transition-colors duration-200 group-hover:text-gold sm:text-xl">
                  Wellspring
                </span>
                <span className="font-serif text-sm font-semibold leading-tight text-white sm:text-base">
                  Schools
                </span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-[15px] leading-7 text-white/75 sm:text-base">
              Nurturing minds, shaping tomorrow. We help every child learn,
              grow and reach their potential.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-base font-semibold text-gold">
              Quick Links
            </h2>

            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex text-[15px] text-white/75 transition-colors duration-200 hover:text-gold sm:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-base font-semibold text-gold">
              School Resources
            </h2>

            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
              {schoolLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex text-[15px] text-white/75 transition-colors duration-200 hover:text-gold sm:text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h2 className="font-serif text-base font-semibold text-gold">
              Contact Us
            </h2>

            <div className="mt-3 space-y-3 text-[15px] leading-7 text-white/75 sm:mt-4 sm:text-base">
              <p>
                Umuahia,
                <br />
                Abia State, Nigeria
              </p>

              <p>
                Have questions about admissions or life at Wellspring?
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-gold px-4 py-2.5 text-sm font-bold text-charcoal transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Get in Touch
                <span className="ml-2" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pb-8 pt-4 sm:pb-10 sm:pt-5">
          <div className="flex flex-col gap-2 text-[11px] leading-5 text-white/65 sm:flex-row sm:items-center sm:justify-between sm:text-xs">
            <p>© 2026 Wellspring Schools. All rights reserved.</p>
            <a
              href="https://viviancodes.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-gold"
            >
              Designed by VivianCodes
            </a>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-8"
      >
        <svg
          viewBox="0 0 1440 32"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0 21C240 31 420 8 660 14C900 20 1100 31 1290 12C1360 5 1400 2 1440 0V32H0Z"
            fill="#FFCC24"
          />
        </svg>
      </div>
    </footer>
  );
}
