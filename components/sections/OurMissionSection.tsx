
import Container from "@/components/ui/Container";

export default function OurMissionSection() {
  return (
    <section className="bg-cream py-5 sm:py-8 lg:py-10">
      <Container>
        <div className="flex items-center gap-3 sm:gap-6 lg:gap-8">
          <div className="flex w-[27%] max-w-40 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full"
              role="img"
              aria-label="Target illustration representing our mission"
            >
              <circle cx="60" cy="60" r="58" fill="#FFCC24" />
              <circle cx="60" cy="60" r="43" fill="#F8E9A9" />
              <circle cx="60" cy="60" r="29" fill="#006341" />
              <circle cx="60" cy="60" r="15" fill="#FFCC24" />
              <circle cx="60" cy="60" r="6" fill="#00452E" />
              <path
                d="M57 62L91 22"
                stroke="#00452E"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M82 22L93 20L91 32"
                stroke="#00452E"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 36L25 40M93 83L100 87"
                stroke="#006341"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="min-w-0">
            <h2 className="text-[clamp(0.9rem,3.5vw,1.75rem)] font-bold leading-tight text-charcoal">
              Our Mission
            </h2>

            <p className="mt-2 text-[clamp(0.58rem,1.7vw,0.95rem)] leading-[1.5] text-muted sm:mt-3 sm:leading-7">
              To provide a supportive and stimulating learning
              environment where every child can achieve their
              full potential.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
