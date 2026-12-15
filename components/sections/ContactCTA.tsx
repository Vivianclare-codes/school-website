
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function ContactCTA() {
  return (
    <section className="bg-forest-deep py-12 sm:py-16">
      <Container>
        <div className="flex items-center justify-between gap-5">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-gold">
              Your Child&apos;s Future Starts Here
            </p>
            <h2 className="font-heading text-xl font-bold leading-snug text-white sm:text-3xl">
              Ready to Join the Wellspring Family?
            </h2>
            <p className="mt-3 text-[10px] leading-5 text-white/75 sm:text-sm sm:leading-6">
              Take the first step towards a rewarding learning journey.
            </p>
          </div>

          <Link
            href="/admissions"
            className="shrink-0 rounded-lg bg-gold px-3 py-2.5 text-[9px] font-bold text-charcoal transition-colors hover:bg-yellow-400 sm:px-6 sm:py-3 sm:text-sm"
          >
            Explore Admissions
          </Link>
        </div>
      </Container>
    </section>
  );
}
