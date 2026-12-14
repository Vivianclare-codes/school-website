
import Container from "@/components/ui/Container";

const requirements = [
  {
    number: "01",
    title: "Completed Application Form",
    description:
      "Parents or guardians should complete the school's admission application form.",
  },
  {
    number: "02",
    title: "Birth Certificate",
    description:
      "A copy of the child's birth certificate or other recognised proof of age.",
  },
  {
    number: "03",
    title: "Recent Passport Photograph",
    description:
      "Recent passport-sized photographs of the applicant.",
  },
  {
    number: "04",
    title: "Previous School Records",
    description:
      "Where applicable, provide the applicant's most recent school report or transfer documents.",
  },
];

export default function AdmissionRequirements() {
  return (
    <section className="bg-cream py-12 sm:py-16">
      <Container>
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            Getting Started
          </p>

          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Admission Requirements
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted">
            Prepare the following documents to help make your child&apos;s
            admission process smooth and straightforward.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {requirements.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-border bg-white p-3 sm:p-5"
            >
              <span className="mb-4 block font-heading text-xl font-bold text-forest/40 sm:text-2xl">
                {item.number}
              </span>

              <h3 className="text-xs font-bold leading-snug text-charcoal sm:text-base">
                {item.title}
              </h3>

              <p className="mt-2 text-[10px] leading-5 text-muted sm:text-sm">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
