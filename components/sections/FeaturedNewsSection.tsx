
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function FeaturedNewsSection() {
  return (
    <section className="bg-cream py-12 sm:py-16">
      <Container>
        <div className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            From Our School Community
          </p>
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Featured Story
          </h2>
        </div>

        <article className="grid grid-cols-[1fr_1fr] items-center gap-4 sm:gap-10">
          <div className="relative aspect-[5/4] overflow-hidden rounded-xl">
            <Image
              src="/images/news/news-1.jpg"
              alt="Students participating in a school activity"
              fill
              sizes="(max-width: 640px) 50vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <span className="inline-block rounded-full bg-pale-green px-2 py-1 text-[9px] font-bold text-forest sm:px-3 sm:text-xs">
              School Highlights
            </span>

            <h3 className="mt-3 font-heading text-base font-bold leading-snug text-charcoal sm:text-2xl">
              Learning, Growing and Achieving Together
            </h3>

            <p className="mt-2 text-[10px] leading-5 text-muted sm:mt-3 sm:text-sm sm:leading-6">
              Every day at Wellspring Schools brings new opportunities for
              discovery, creativity and personal growth. We celebrate the
              experiences that make our school community special.
            </p>

            <Link
              href="/contact"
              className="mt-4 inline-flex text-[10px] font-bold text-forest underline underline-offset-4 sm:text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </article>
      </Container>
    </section>
  );
}
