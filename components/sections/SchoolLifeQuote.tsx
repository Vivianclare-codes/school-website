
import Container from "@/components/ui/Container";

export default function SchoolLifeQuote() {
  return (
    <section className="bg-forest-deep py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span
            aria-hidden="true"
            className="mb-2 block font-heading text-5xl leading-none text-gold"
          >
            “
          </span>

          <h2 className="font-heading text-2xl font-bold leading-snug text-white sm:text-4xl">
            A happy child is a successful child.
          </h2>

          <p className="mt-4 text-sm leading-6 text-white/75 sm:text-base">
            At Wellspring Schools, we create an environment where every child
            feels valued, discovers their strengths and grows with confidence.
          </p>
        </div>
      </Container>
    </section>
  );
}
