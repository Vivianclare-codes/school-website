
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest">
      {/* Subtle background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-white/10 sm:h-72 sm:w-72"
      />

      <Container>
        <div className="relative grid grid-cols-[1.05fr_0.95fr] items-center gap-4 py-10 sm:gap-8 sm:py-14 lg:min-h-[590px] lg:gap-14 lg:py-20">
          {/* Hero content */}
          <div className="relative z-10 min-w-0">
            <div className="mb-4 flex items-center gap-2 sm:mb-6">
              <span className="h-[2px] w-5 bg-gold sm:w-9" />
              <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-gold sm:text-xs sm:tracking-[0.2em]">
                A brighter beginning starts here
              </p>
            </div>

            <h1 className="font-serif text-[clamp(1.65rem,5.8vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white lg:text-[4.25rem]">
              Where young
              <span className="block">minds grow and</span>
              <span className="relative inline-block text-gold">
                futures begin.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[3px] w-2/3 bg-gold/50 sm:-bottom-2"
                />
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[11px] leading-6 text-white/80 sm:mt-7 sm:text-sm sm:leading-7 lg:text-base">
              A nurturing learning community where curiosity is encouraged,
              character is built and every child is inspired to reach their
              potential.
            </p>

            <div className="mt-6 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-5">
              <Button
                href="/admissions"
                variant="accent"
                className="min-h-10 px-3 text-[10px] sm:min-h-12 sm:px-6 sm:text-sm"
              >
                Explore Admissions
                <span aria-hidden="true">→</span>
              </Button>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-[10px] font-semibold text-white transition-colors hover:text-gold sm:text-sm"
              >
                Get to know us
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-white/20 pt-5 sm:mt-10 sm:gap-5 sm:pt-6">
              <div className="flex -space-x-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-forest bg-gold text-[9px] font-bold text-forest sm:h-9 sm:w-9 sm:text-xs">
                  N
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-forest bg-white text-[9px] font-bold text-forest sm:h-9 sm:w-9 sm:text-xs">
                  P
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-forest bg-soft-green text-[9px] font-bold text-forest sm:h-9 sm:w-9 sm:text-xs">
                  S
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold text-white sm:text-xs">
                  One school, three learning stages
                </p>
                <p className="mt-1 text-[9px] text-white/65 sm:text-[11px]">
                  Nursery · Primary · Secondary
                </p>
              </div>
            </div>
          </div>

          {/* Hero photograph */}
          <div className="relative min-w-0">
            <div className="absolute -bottom-3 -left-3 h-20 w-20 border-b-[5px] border-l-[5px] border-gold sm:-bottom-4 sm:-left-4 sm:h-28 sm:w-28" />

            <div className="relative h-[250px] overflow-hidden rounded-tl-[55px] rounded-br-[55px] sm:h-[390px] sm:rounded-tl-[90px] sm:rounded-br-[90px] lg:h-[490px]">
              <Image
                src="/images/home/hero.jpg"
                alt="Students learning together in a bright, welcoming classroom"
                fill
                priority
                sizes="(max-width: 640px) 45vw, 55vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>

            <div className="absolute -right-1 top-5 max-w-[105px] rounded-l-md bg-gold px-3 py-2 shadow-lg sm:-right-3 sm:top-10 sm:max-w-[155px] sm:px-4 sm:py-3">
              <p className="text-[8px] font-bold uppercase tracking-wider text-forest sm:text-[10px]">
                Wellspring Schools
              </p>
              <p className="mt-1 font-serif text-[10px] leading-snug text-forest sm:text-sm">
                Nurturing minds, shaping tomorrow.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
