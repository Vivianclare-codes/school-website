
import Container from "@/components/ui/Container";

const questions = [
  {
    question: "Which classes can I apply for?",
    answer:
      "Wellspring Schools provides education across Nursery, Primary and Secondary levels. Contact the school to enquire about placement availability.",
  },
  {
    question: "Does my child need to sit for an entrance assessment?",
    answer:
      "An appropriate assessment or interaction may be arranged depending on the child's age and intended class.",
  },
  {
    question: "Can I visit the school before applying?",
    answer:
      "Yes. Parents and guardians are encouraged to make an enquiry and arrange a visit to learn more about the school environment.",
  },
  {
    question: "What documents should I bring?",
    answer:
      "You should prepare the completed application form, birth certificate, passport photographs and previous school records where applicable.",
  },
];

export default function AdmissionsFAQ() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            Need More Information?
          </p>
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
          {questions.map((item) => (
            <article
              key={item.question}
              className="rounded-xl border border-border bg-cream p-4 sm:p-5"
            >
              <h3 className="text-sm font-bold leading-snug text-charcoal sm:text-base">
                {item.question}
              </h3>
              <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
