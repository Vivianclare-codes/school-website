
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function AdmissionsCTA() {
  return (
    <section className="border-b border-white/15 bg-forest-deep py-6 sm:py-8 lg:py-9">
      <Container>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <h2 className="text-[clamp(1rem,2.8vw,1.75rem)] font-bold leading-tight text-white">
              Ready to Join Our School Family?
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">
              Take the first step towards a brighter future for your child.
            </p>
          </div>

          <Link
            href="/admissions"
            className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-full bg-gold px-4 py-2.5 text-xs font-bold text-forest-deep transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:min-h-11 sm:px-5 sm:text-sm"
          >
            Start Admission Process
            <span className="ml-1.5" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
