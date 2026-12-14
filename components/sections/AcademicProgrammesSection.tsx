
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function AcademicProgrammesSection() {
  return (
    <section className="bg-cream py-7 sm:py-10 lg:py-14">
      <Container>
        <div className="grid grid-cols-[1fr_0.9fr] items-center gap-3 sm:grid-cols-2 sm:gap-8 lg:gap-12">
          <div className="min-w-0">
            <h2 className="text-[clamp(0.9rem,3.8vw,2rem)] font-bold leading-tight text-charcoal">
              Our Academic Programmes
            </h2>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-4 sm:leading-7">
              We offer a well-rounded curriculum designed to meet
              the educational needs of every child, from nursery
              to secondary school.
            </p>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-3 sm:leading-7">
              Our programmes combine academic excellence with
              character development and practical skills, helping
              learners build a strong foundation for the future.
            </p>

            <Link
              href="#learning-stages"
              className="mt-3 inline-flex min-h-7 items-center justify-center rounded-md bg-forest px-3 py-1.5 text-[clamp(0.55rem,1.6vw,0.875rem)] font-semibold text-white transition-colors hover:bg-forest-dark sm:mt-5 sm:min-h-10 sm:px-5 sm:py-2.5"
            >
              Our Approach
              <span className="ml-1.5" aria-hidden="true">
                →
              </span>
            </Link>
          </div>

          <div className="relative aspect-[5/4] min-w-0 overflow-hidden rounded-lg sm:rounded-xl">
            <Image
              src="/images/academics/academic-programmes.jpg"
              alt="Books and a globe representing learning and education"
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
