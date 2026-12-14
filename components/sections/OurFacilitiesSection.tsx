
import Image from "next/image";
import Container from "@/components/ui/Container";

const facilities = [
  {
    title: "Well-equipped Classrooms",
    image: "/images/school-life/classrooms.jpg",
  },
  {
    title: "Modern Library",
    image: "/images/school-life/library.jpg",
  },
  {
    title: "Sports Facilities",
    image: "/images/school-life/sports.jpg",
  },
  {
    title: "ICT Centre",
    image: "/images/school-life/ict-centre.jpg",
  },
];

export default function OurFacilitiesSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              A Place to Thrive
            </p>
            <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
              Our Facilities
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm leading-6 text-muted sm:block">
            Thoughtfully designed spaces that support learning, creativity,
            discovery and healthy development.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-5">
          {facilities.map((facility) => (
            <article key={facility.title} className="min-w-0">
              <div className="relative mb-3 aspect-[4/5] overflow-hidden rounded-lg sm:rounded-xl">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  sizes="(max-width: 640px) 25vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <h3 className="text-center text-[10px] font-bold leading-tight text-charcoal sm:text-base">
                {facility.title}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
