
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function WelcomeSection() {
  return (
    <section className="bg-cream py-5 sm:py-8 lg:py-12">
      <Container>
        <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-3 sm:grid-cols-2 sm:gap-8 lg:gap-10">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg sm:aspect-[16/10] sm:rounded-xl">
            <Image
              src="/images/home/school-building.jpg"
              alt="The welcoming campus of Wellspring Schools"
              fill
              sizes="(max-width: 639px) 42vw, (max-width: 1023px) 46vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 py-1">
            <h2 className="text-[clamp(1.25rem,3.5vw,1.875rem)] font-bold leading-tight text-charcoal">
              Welcome to Wellspring Schools
            </h2>

            <p className="mt-2 text-[clamp(0.875rem,1.8vw,1rem)] leading-[1.65] text-muted sm:mt-4 sm:leading-7">
              We are committed to providing quality education in a safe,
              supportive and stimulating environment where every child
              can thrive.
            </p>

            <p className="mt-2 text-[clamp(0.875rem,1.8vw,1rem)] leading-[1.65] text-muted sm:mt-3 sm:leading-7">
              Our vision is to raise confident, well-rounded individuals
              who are equipped to make a positive impact in society.
            </p>

            <Link
              href="/about"
              className="mt-3 inline-flex min-h-7 items-center justify-center rounded-md bg-forest px-3 py-1.5 text-[clamp(0.55rem,1.6vw,0.875rem)] font-semibold text-white transition-colors hover:bg-forest-dark sm:mt-5 sm:min-h-10 sm:px-5 sm:py-2.5"
            >
              Learn More
              <span className="ml-1.5" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
