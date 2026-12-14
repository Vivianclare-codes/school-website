
import Container from "@/components/ui/Container";

const coreValues = [
  {
    title: "Excellence",
    icon: "🏆",
  },
  {
    title: "Integrity",
    icon: "🛡️",
  },
  {
    title: "Respect",
    icon: "🤝",
  },
  {
    title: "Teamwork",
    icon: "👥",
  },
  {
    title: "Compassion",
    icon: "💛",
  },
];

export default function OurCoreValuesSection() {
  return (
    <section className="bg-cream py-5 sm:py-8 lg:py-10">
      <Container>
        <h2 className="text-[clamp(0.9rem,3.5vw,1.75rem)] font-bold leading-tight text-charcoal">
          Our Core Values
        </h2>

        <div className="mt-4 grid grid-cols-5 gap-1.5 sm:mt-6 sm:gap-3 lg:gap-4">
          {coreValues.map((value) => (
            <article
              key={value.title}
              className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-border bg-white px-1 py-3 text-center shadow-sm sm:rounded-xl sm:px-3 sm:py-5"
            >
              <span
                aria-hidden="true"
                className="text-lg leading-none sm:text-2xl lg:text-3xl"
              >
                {value.icon}
              </span>

              <h3 className="mt-2 text-[clamp(0.48rem,1.5vw,0.875rem)] font-bold leading-tight text-charcoal">
                {value.title}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
