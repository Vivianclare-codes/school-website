
import Container from "@/components/ui/Container";

const features = [
  {
    number: "01",
    title: "Experienced & Caring Staff",
    symbol: "✿",
  },
  {
    number: "02",
    title: "Conducive Learning Environment",
    symbol: "▤",
  },
  {
    number: "03",
    title: "Holistic Development",
    symbol: "♧",
  },
  {
    number: "04",
    title: "Strong Academic Performance",
    symbol: "♜",
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-pale-green py-6 sm:py-8 lg:py-10">
      <Container>
        <h2 className="mb-5 text-center text-lg font-bold text-charcoal sm:mb-7 sm:text-2xl">
          Why Choose Our School?
        </h2>

        <div className="grid grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
          {features.map((feature) => (
            <article
              key={feature.number}
              className="flex min-w-0 flex-col items-center justify-center rounded-lg bg-white px-1.5 py-3 text-center shadow-sm sm:rounded-xl sm:px-3 sm:py-5"
            >
              <span
                aria-hidden="true"
                className="mb-2 flex h-7 w-7 items-center justify-center text-lg font-bold text-forest sm:mb-3 sm:h-10 sm:w-10 sm:text-2xl"
              >
                {feature.symbol}
              </span>

              <h3 className="text-[clamp(0.48rem,1.65vw,0.875rem)] font-bold leading-tight text-charcoal">
                {feature.title}
              </h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
