
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function OurStorySection() {
  return (
    <section className="bg-cream py-7 sm:py-10 lg:py-14">
      <Container>
        <div className="grid grid-cols-[1fr_0.9fr] items-center gap-3 sm:grid-cols-2 sm:gap-8 lg:gap-12">
          <div className="min-w-0">
            <h2 className="text-[clamp(0.9rem,3.8vw,2rem)] font-bold leading-tight text-charcoal">
              Our Story
            </h2>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-4 sm:leading-7">
              Wellspring Schools was established in 2012 with a clear
              vision: to provide quality education that nurtures the
              whole child — academically, socially and morally.
            </p>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-3 sm:leading-7">
              Over the years, we have remained committed to excellence,
              innovation and the development of future leaders.
              We believe every child deserves an environment where
              they can learn, grow and thrive.
            </p>
          </div>

          <div className="relative aspect-[4/5] min-w-0 overflow-hidden rounded-lg sm:aspect-[5/4] sm:rounded-xl">
            <Image
              src="/images/about/about-story.jpg"
              alt="The Wellspring Schools campus"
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
