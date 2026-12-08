
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const schoolLifeImages = [
  {
    src: "/images/school-life/school-life-1.jpg",
    alt: "Pupils enjoying an activity at school",
    className: "aspect-[5/4]",
  },
  {
    src: "/images/school-life/school-life-2.jpg",
    alt: "Students taking part in a school activity",
    className: "aspect-[5/4]",
  },
  {
    src: "/images/school-life/school-life-3.jpg",
    alt: "Children participating in school life",
    className: "aspect-[5/4]",
  },
  {
    src: "/images/school-life/school-life-4.jpg",
    alt: "Students learning and spending time together",
    className: "aspect-[5/4]",
  },
];

export default function SchoolLifeSection() {
  return (
    <section className="bg-cream py-6 sm:py-10 lg:py-14">
      <Container>
        <div className="grid grid-cols-[0.85fr_1.15fr] items-center gap-3 sm:grid-cols-2 sm:gap-8 lg:gap-12">
          <div className="min-w-0">
            <h2 className="text-[clamp(0.9rem,3.8vw,2rem)] font-bold leading-tight text-charcoal">
              School Life in Action
            </h2>

            <p className="mt-2 text-[clamp(0.6rem,1.8vw,1rem)] leading-[1.5] text-muted sm:mt-4 sm:leading-7">
              Every day at Wellspring Schools is an opportunity to
              learn, explore, build friendships and discover new
              possibilities.
            </p>

            <Link
              href="/school-life"
              className="mt-3 inline-flex min-h-7 items-center justify-center rounded-md bg-forest px-3 py-1.5 text-[clamp(0.55rem,1.6vw,0.875rem)] font-semibold text-white transition-colors hover:bg-forest-dark sm:mt-5 sm:min-h-10 sm:px-5 sm:py-2.5"
            >
              View Gallery
              <span className="ml-1.5" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-1.5 sm:gap-3">
            {schoolLifeImages.map((image) => (
              <div
                key={image.src}
                className={`relative min-w-0 overflow-hidden rounded-md sm:rounded-lg ${image.className}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 639px) 25vw, (max-width: 1023px) 23vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
