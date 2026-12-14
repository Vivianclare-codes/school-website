
import Container from "@/components/ui/Container";

const steps = [
  {
    number: "01",
    title: "Make an Enquiry",
    description:
      "Contact the school to express your interest and learn about available spaces.",
  },
  {
    number: "02",
    title: "Complete the Application",
    description:
      "Obtain and complete the admission form, providing the required information and documents.",
  },
  {
    number: "03",
    title: "Assessment and Interaction",
    description:
      "The school will arrange an appropriate assessment or interaction with the applicant.",
  },
  {
    number: "04",
    title: "Admission Decision",
    description:
      "Successful applicants will receive further information about admission and resumption.",
  },
];

export default function AdmissionProcess() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            Your Next Steps
          </p>
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            How to Apply
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
          {steps.map((step) => (
            <article
              key={step.number}
              className="border-t-[3px] border-gold bg-cream p-3 sm:p-5"
            >
              <span className="font-heading text-2xl font-bold text-forest/40">
                {step.number}
              </span>
              <h3 className="mt-3 text-xs font-bold leading-snug text-charcoal sm:text-base">
                {step.title}
              </h3>
              <p className="mt-2 text-[10px] leading-5 text-muted sm:text-sm">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
