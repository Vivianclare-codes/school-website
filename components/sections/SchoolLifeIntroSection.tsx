
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function SchoolLifeIntroSection() {
  return (
    <section className="bg-cream py-7 sm:py-10 lg:py-14">
      <Container>
        <div className="grid grid-cols-[1fr_0.9fr] items-center gap-3 sm:grid-cols-2 sm:gap-8 lg:gap-12">
          <div className="min-w-0">
            <h2 className="text-[clamp(0.9rem,3.8vw,2rem)] font-bold leading-tight text-charcoal">
              Life Beyond the Classroom
            </h2>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-4 sm:leading-7">
              A vibrant school life helps our students develop
              confidence, build friendships and explore their talents.
            </p>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-3 sm:leading-7">
              From sports and arts to clubs and competitions,
              there is always something exciting happening at
              Wellspring Schools.
            </p>

            <Link
              href="#facilities"
              className="mt-3 inline-flex min-h-7 items-center justify-center rounded-md bg-forest px-3 py-1.5 text-[clamp(0.55rem,1.6vw,0.875rem)] font-semibold text-white transition-colors hover:bg-forest-dark sm:mt-5 sm:min-h-10 sm:px-5 sm:py-2.5"
            >
              Our Activities
              <span className="ml-1.5" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="relative aspect-[5/4] min-w-0 overflow-hidden rounded-lg sm:rounded-xl">
            <Image
              src="/images/school-life/school-life-2.jpg"
              alt="Students participating in activities at Wellspring Schools"
              fill
              sizes="(max-width: 639px) 43vw, (max-width: 1023px) 46vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
