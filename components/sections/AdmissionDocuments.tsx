
import Container from "@/components/ui/Container";

const documents = [
  "Completed admission application form",
  "Copy of the child's birth certificate",
  "Recent passport photographs",
  "Previous school report or transfer documents, where applicable",
];

export default function AdmissionDocuments() {
  return (
    <section className="bg-pale-green py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-[1fr_0.9fr] items-center gap-5 sm:gap-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              Be Prepared
            </p>
            <h2 className="font-heading text-xl font-bold text-charcoal sm:text-3xl">
              Documents to Prepare
            </h2>
            <p className="mt-3 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
              Having these documents ready will help make the application
              process easier.
            </p>
          </div>

          <div className="rounded-xl bg-white p-3 sm:p-6">
            <ul className="space-y-3 sm:space-y-4">
              {documents.map((document) => (
                <li key={document} className="flex items-start gap-2">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-pale-green text-xs font-bold text-forest">
                    ✓
                  </span>
                  <span className="text-[10px] leading-5 text-charcoal sm:text-sm">
                    {document}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
