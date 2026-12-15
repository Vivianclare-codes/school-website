
import Image from "next/image";
import Container from "@/components/ui/Container";

const news = [
  {
    image: "/images/news/news-1.jpg",
    category: "School Highlights",
    title: "Learning Beyond the Classroom",
    description:
      "Discover the experiences that help our pupils develop confidence, curiosity and practical skills.",
  },
  {
    image: "/images/news/news-2.jpg",
    category: "Student Activities",
    title: "Growing Through Creativity",
    description:
      "We encourage every learner to explore their interests and express their individual talents.",
  },
  {
    image: "/images/news/news-3.jpg",
    category: "School Community",
    title: "Building Memories Together",
    description:
      "Our school community creates opportunities for friendship, teamwork and meaningful experiences.",
  },
];

export default function NewsGridSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            What&apos;s Happening
          </p>
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Latest News & Updates
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-5">
          {news.map((item) => (
            <article key={item.title} className="min-w-0">
              <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-lg sm:rounded-xl">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 33vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <p className="text-[8px] font-bold uppercase tracking-wider text-forest sm:text-[10px]">
                {item.category}
              </p>

              <h3 className="mt-1 text-[10px] font-bold leading-snug text-charcoal sm:text-base">
                {item.title}
              </h3>

              <p className="mt-2 hidden text-sm leading-6 text-muted sm:block">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
