import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const learningStages = [
  {
    title: "Nursery",
    description: "Play, Learn, Grow",
    image: "/images/home/nursery.jpg",
    alt: "Young children participating in a nursery classroom activity",
  },
  {
    title: "Primary",
    description: "Build a Strong Foundation",
    image: "/images/home/primary.jpg",
    alt: "Primary school pupils learning together in a classroom",
  },
  {
    title: "Secondary",
    description: "Prepare for a Greater Future",
    image: "/images/home/secondary.jpg",
    alt: "Secondary school students participating in a learning activity",
  },
];

export default function LearningStages() {
  return (
    <section
      aria-labelledby="learning-stages-heading"
      className="bg-cream py-5 sm:py-8"
    >
      <Container>
        <h2 id="learning-stages-heading" className="sr-only">
          Our Learning Stages
        </h2>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {learningStages.map((stage) => (
            <article
              key={stage.title}
              className="group min-w-0 overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(max-width: 479px) 29vw, (max-width: 1023px) 31vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-2 sm:p-4">
                <div className="flex items-center justify-between gap-1">
                  <h3 className="min-w-0 text-[clamp(0.5625rem,2.8vw,1.125rem)] font-bold leading-tight text-charcoal">
                    {stage.title}
                  </h3>

                  <Link
                    href="/academics"
                    aria-label={`Explore ${stage.title}`}
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest text-[9px] font-bold text-white transition-colors hover:bg-forest-dark sm:h-7 sm:w-7 sm:text-sm"
                  >
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                <p className="mt-1 text-[clamp(0.5rem,2vw,0.875rem)] leading-[1.25] text-muted sm:mt-2 sm:leading-5">
                  {stage.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
