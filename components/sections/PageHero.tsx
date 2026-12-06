
import Link from "next/link";
import Container from "@/components/ui/Container";

type PageHeroProps = {
  title: string;
  description: string;
  breadcrumb?: string;
};

export default function PageHero({
  title,
  description,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="bg-pale-green py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-xs font-medium text-muted"
          >
            <Link
              href="/"
              className="transition-colors hover:text-forest"
            >
              Home
            </Link>

            {breadcrumb && (
              <>
                <span aria-hidden="true">/</span>
                <span className="text-forest">{breadcrumb}</span>
              </>
            )}
          </nav>

          <h1 className="text-4xl font-semibold leading-tight text-charcoal sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            {description}
          </p>

          <div className="mt-7 h-1 w-16 rounded-full bg-gold" />
        </div>
      </Container>
    </section>
  );
}
