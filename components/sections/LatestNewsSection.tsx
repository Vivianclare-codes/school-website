
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const newsItems = [
  {
    image: "/images/news/news-1.jpg",
    alt: "Pupils participating in a classroom learning activity",
    category: "Learning",
    title: "Learning Beyond the Classroom",
    description: "Hands-on learning helps pupils explore new ideas.",
  },
  {
    image: "/images/news/news-2.jpg",
    alt: "Students taking part in a school event",
    category: "School Activities",
    title: "Growing Through New Experiences",
    description: "New experiences help pupils discover their strengths.",
  },
  {
    image: "/images/news/news-3.jpg",
    alt: "Children enjoying a school activity together",
    category: "School Life",
    title: "Making Memories at Wellspring",
    description: "We celebrate friendships and achievements in school life.",
  },
];

export default function LatestNewsSection() {
  return (
    <section className="bg-cream py-6 sm:py-10 lg:py-14">
      <Container>
        <div className="mb-4 flex items-center justify-between gap-2 sm:mb-6">
          <h2 className="text-[clamp(0.9rem,3.8vw,2rem)] font-bold leading-tight text-charcoal">
            Latest News & Updates
          </h2>

          <Link
            href="/news"
            className="shrink-0 text-[clamp(0.55rem,1.7vw,0.875rem)] font-semibold text-forest transition-[color,transform] duration-200 hover:translate-x-0.5 hover:text-forest-dark"
          >
            View All News →
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
          {newsItems.map((item) => (
            <article
              key={item.title}
              className="group min-w-0 overflow-hidden rounded-lg border border-border bg-white shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 30vw, (max-width: 1023px) 31vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-2 sm:p-4">
                <p className="text-[clamp(0.625rem,1.8vw,0.75rem)] font-semibold uppercase tracking-wide text-forest">
                  {item.category}
                </p>

                <h3 className="mt-1 text-[clamp(0.72rem,2.6vw,1.125rem)] font-bold leading-tight text-charcoal transition-colors duration-200 group-hover:text-forest">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-[clamp(0.6875rem,1.9vw,0.875rem)] leading-[1.4] text-muted sm:mt-2 sm:leading-6">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
