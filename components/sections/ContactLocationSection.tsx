
import Container from "@/components/ui/Container";

export default function ContactLocationSection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-[1fr_1fr] items-center gap-5 sm:gap-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              Come Visit Us
            </p>

            <h2 className="font-heading text-xl font-bold leading-snug text-charcoal sm:text-3xl">
              We&apos;re Located in Umuahia
            </h2>

            <p className="mt-3 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
              We welcome parents and guardians who would like to learn more
              about our learning environment and school community.
            </p>

            <p className="mt-4 text-xs font-semibold text-forest sm:text-sm">
              Umuahia, Abia State, Nigeria
            </p>
          </div>

          <div className="relative overflow-hidden rounded-xl bg-pale-green">
            <div className="flex aspect-[5/4] flex-col items-center justify-center p-4 text-center sm:p-8">
              <span className="mb-3 text-3xl text-forest sm:text-5xl" aria-hidden="true">
                ⌖
              </span>
              <h3 className="font-heading text-base font-bold text-forest sm:text-xl">
                Wellspring Schools
              </h3>
              <p className="mt-2 text-[10px] leading-5 text-muted sm:text-sm">
                Umuahia, Abia State
              </p>
              <p className="mt-3 text-[9px] text-muted sm:text-xs">
                School location illustration
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
