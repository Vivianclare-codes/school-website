import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-32 h-72 w-72 rounded-full border border-forest/10 sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full border border-forest/10 sm:h-72 sm:w-72"
      />

      <Container>
        <div className="relative grid grid-cols-[1.05fr_0.95fr] items-center gap-3 py-8 sm:gap-8 sm:py-12 lg:min-h-[560px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-12">
          <div className="relative z-10 max-w-xl">
            <p className="mb-3 text-[8px] font-bold uppercase tracking-[0.12em] text-forest min-[375px]:text-[9px] sm:mb-5 sm:text-sm">
              A brighter beginning starts here
            </p>

            <h1
              style={{ fontFamily: "var(--font-dm-sans)" }}
              className="text-[clamp(1.2rem,4.5vw,4.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-forest"
            >
              Big Dreams
              <span className="block">
                Begin <span className="text-gold">Here</span>
              </span>
            </h1>

            <p className="mt-3 max-w-md text-[clamp(0.625rem,1.5vw,1rem)] leading-[1.5] text-muted sm:mt-6 sm:leading-7">
              A nurturing environment where every child discovers their
              potential and grows in confidence.
            </p>

            <div className="mt-4 flex flex-col items-start gap-2 sm:mt-8 sm:gap-3 md:flex-row md:items-center">
              <Button
                href="/about"
                variant="primary"
                className="min-h-9 w-full max-w-[155px] whitespace-nowrap rounded-full px-2 py-2 text-[clamp(0.5rem,2.4vw,0.625rem)] sm:min-h-11 sm:px-3 sm:text-xs md:w-auto md:max-w-none lg:min-h-12 lg:px-6 lg:text-sm"
              >
                Explore Our School
                <span aria-hidden="true">→</span>
              </Button>

              <Button
                href="/admissions"
                variant="accent"
                className="min-h-9 w-full max-w-[155px] whitespace-nowrap rounded-full px-2 py-2 text-[clamp(0.5rem,2.4vw,0.625rem)] sm:min-h-11 sm:px-3 sm:text-xs md:w-auto md:max-w-none lg:min-h-12 lg:px-6 lg:text-sm"
              >
                Admissions Enquiry
                <span aria-hidden="true">→</span>
              </Button>
            </div>
          </div>

          <div className="relative min-w-0">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 -left-3 h-16 w-16 rounded-bl-2xl border-b-4 border-l-4 border-gold sm:-bottom-4 sm:-left-4 sm:h-24 sm:w-24"
            />
            <div className="relative h-[220px] overflow-hidden rounded-xl shadow-lg sm:h-[340px] sm:rounded-2xl lg:h-[460px]">
              <Image
                src="/images/home/hero.jpg"
                alt="A teacher supporting students in a welcoming classroom"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
