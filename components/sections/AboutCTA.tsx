
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function AboutCTA() {
  return (
    <section className="bg-cream py-6 sm:py-9 lg:py-12">
      <Container>
        <div className="flex items-center justify-between gap-3 rounded-xl bg-forest-deep px-4 py-5 sm:gap-6 sm:px-8 sm:py-7 lg:px-10">
          <div className="flex min-w-0 items-center gap-2 sm:gap-5">
            <div className="w-10 shrink-0 text-gold sm:w-16 lg:w-20">
              <svg
                viewBox="0 0 100 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full"
                role="img"
                aria-label="Graduation cap illustration"
              >
                <path
                  d="M5 27L50 7L95 27L50 48L5 27Z"
                  fill="#FFCC24"
                />
                <path
                  d="M23 36V55C23 63 35 70 50 70C65 70 77 63 77 55V36L50 49L23 36Z"
                  fill="#E6B51E"
                />
                <path
                  d="M94 28V54"
                  stroke="#FFCC24"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="94" cy="59" r="5" fill="#FFCC24" />
                <path
                  d="M50 8L50 1"
                  stroke="#FFCC24"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h2 className="min-w-0 text-[clamp(0.75rem,3vw,1.5rem)] font-bold leading-tight text-white">
              Together, we build
              <br />
              brighter futures.
            </h2>
          </div>

          <Link
            href="/admissions"
            className="inline-flex min-h-8 shrink-0 items-center justify-center rounded-full bg-gold px-3 py-2 text-[clamp(0.55rem,1.6vw,0.875rem)] font-bold text-forest-deep transition-colors hover:bg-yellow-300 sm:min-h-10 sm:px-5"
          >
            Learn More
            <span className="ml-1.5" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
