
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function NewsEventsCTA() {
  return (
    <section className="bg-forest-deep py-12 sm:py-16">
      <Container>
        <div className="flex items-center justify-between gap-5">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Be Part of Our Community
            </p>

            <h2 className="font-heading text-xl font-bold leading-snug text-white sm:text-3xl">
              There&apos;s Always Something Happening at Wellspring.
            </h2>

            <p className="mt-3 text-[10px] leading-5 text-white/75 sm:text-sm sm:leading-6">
              Get in touch to learn more about our school community and the
              experiences we offer.
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 rounded-lg bg-gold px-3 py-2.5 text-[9px] font-bold text-charcoal transition-colors hover:bg-yellow-400 sm:px-6 sm:py-3 sm:text-sm"
          >
            Contact Us
          </Link>
        </div>
      </Container>
    </section>
  );
}
