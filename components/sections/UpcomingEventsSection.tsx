
import Container from "@/components/ui/Container";

const events = [
  {
    category: "Sports",
    title: "Inter-House Sports",
    description:
      "A celebration of teamwork, fitness and healthy competition among our learners.",
  },
  {
    category: "Culture",
    title: "Cultural Day",
    description:
      "An opportunity for pupils to appreciate the richness and diversity of Nigerian culture.",
  },
  {
    category: "Community",
    title: "Parents' Open Day",
    description:
      "A chance for parents and guardians to connect with teachers and celebrate pupil progress.",
  },
];

export default function UpcomingEventsSection() {
  return (
    <section className="bg-pale-green py-12 sm:py-16">
      <Container>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            Mark Your Calendar
          </p>
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Upcoming Events
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-5">
          {events.map((event, index) => (
            <article
              key={event.title}
              className="min-w-0 rounded-lg bg-white p-3 sm:rounded-xl sm:p-6"
            >
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-gold font-heading text-sm font-bold text-charcoal sm:size-10 sm:text-base">
                0{index + 1}
              </span>

              <p className="mt-3 text-[8px] font-bold uppercase tracking-wider text-forest sm:text-[10px]">
                {event.category}
              </p>

              <h3 className="mt-1 text-[10px] font-bold leading-snug text-charcoal sm:text-base">
                {event.title}
              </h3>

              <p className="mt-2 text-[9px] leading-4 text-muted sm:text-sm sm:leading-6">
                {event.description}
              </p>

              <p className="mt-3 text-[8px] font-semibold text-forest sm:text-xs">
                Date to be announced
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
