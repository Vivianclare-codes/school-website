
import Container from "@/components/ui/Container";

export default function OurVisionSection() {
  return (
    <section className="bg-cream pb-6 sm:pb-9 lg:pb-12">
      <Container>
        <div className="flex items-center justify-between gap-3 rounded-xl bg-pale-green px-4 py-4 sm:px-8 sm:py-6 lg:px-10">
          <div className="min-w-0 max-w-2xl">
            <h2 className="text-[clamp(0.9rem,3.5vw,1.75rem)] font-bold leading-tight text-forest-deep">
              Our Vision
            </h2>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-charcoal sm:mt-3 sm:leading-6">
              To be a leading educational institution, producing
              confident, responsible and innovative learners who
              make a positive difference in the world.
            </p>
          </div>

          <div className="flex w-[25%] max-w-36 shrink-0 items-center justify-center text-forest">
            <svg
              viewBox="0 0 120 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
              role="img"
              aria-label="Illustration of a telescope"
            >
              <path
                d="M22 77L82 22L94 34L34 89L22 77Z"
                fill="#D6A51B"
              />
              <path
                d="M73 15L91 3L108 20L96 38L73 15Z"
                fill="#006341"
              />
              <path
                d="M82 22L94 34L101 27L89 15L82 22Z"
                fill="#FFCC24"
              />
              <path
                d="M36 88L20 94L24 77L36 88Z"
                fill="#00452E"
              />
              <path
                d="M58 48L69 59L56 72L45 61L58 48Z"
                fill="#FFCC24"
              />
              <path
                d="M49 72L63 86M63 86L73 93M63 86L55 97"
                stroke="#00452E"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M17 43L24 49M40 16L42 25M105 56L114 58"
                stroke="#D6A51B"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="17" cy="25" r="3" fill="#D6A51B" />
              <circle cx="106" cy="75" r="3" fill="#006341" />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}
