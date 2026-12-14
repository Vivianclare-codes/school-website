
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function SchoolLifeHero() {
  return (
    <>
      <section className="relative h-[180px] overflow-hidden sm:h-[220px] lg:h-[280px]">
        <Image
          src="/images/school-life/school-life-1.jpg"
          alt="Students enjoying activities at Wellspring Schools"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/10" />

        <Container>
          <div className="relative flex h-[180px] items-center sm:h-[220px] lg:h-[280px]">
            <div className="max-w-xl">
              <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                School Life
              </h1>

              <p className="mt-2 text-xs font-medium text-white sm:text-sm lg:text-base">
                Learn, Play and Grow Together
              </p>
            </div>
          </div>
        </Container>
      </section>

      <div className="border-b border-border bg-cream py-3">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-muted"
          >
            <Link href="/" className="transition-colors hover:text-forest">
              Home
            </Link>

            <span aria-hidden="true">›</span>

            <span className="font-medium text-forest">School Life</span>
          </nav>
        </Container>
      </div>
    </>
  );
}
