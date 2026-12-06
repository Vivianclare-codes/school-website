
import Link from "next/link";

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
    <footer className="bg-forest-deep text-white">
      <div className="container-width">
        {/* Main footer */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12 lg:py-14">
          {/* School identity */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold font-serif text-xl font-bold text-gold"
                aria-hidden="true"
              >
                W
              </span>

              <span className="flex flex-col">
                <span className="font-serif text-xl font-bold leading-tight text-white">
                  Wellspring
                </span>
                <span className="font-serif text-base font-semibold leading-tight text-white">
                  Schools
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/75">
              Nurturing Minds, Shaping Tomorrow. A welcoming learning
              community committed to helping every child learn, grow and
              reach their potential.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-gold">
              Quick Links
            </h2>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* School resources */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-gold">
              School Resources
            </h2>

            <ul className="mt-5 space-y-3">
              {schoolLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact information */}
          <div>
            <h2 className="font-serif text-lg font-semibold text-gold">
              Contact Us
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-6 text-white/75">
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
                className="inline-flex items-center justify-center rounded-md bg-gold px-5 py-3 text-xs font-bold text-charcoal transition-colors hover:bg-white"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Copyright strip */}
        <div className="border-t border-white/20 py-5">
          <div className="flex flex-col gap-3 text-center text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p>
              © 2026 Wellspring Schools. All rights reserved.
            </p>

            <p>
              Nurturing Minds, Shaping Tomorrow.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
