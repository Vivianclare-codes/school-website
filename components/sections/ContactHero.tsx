
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function ContactHero() {
  return (
    <section className="relative flex min-h-[220px] items-center overflow-hidden sm:min-h-[280px]">
      <Image
        src="/images/home/school-building.jpg"
        alt="Wellspring Schools campus"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-forest-deep/65" />

      <Container>
        <div className="relative z-10 py-12 text-center text-white sm:py-16">
          <h1 className="font-heading text-3xl font-bold sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
            We&apos;d Love to Hear From You. Let&apos;s Start a Conversation.
          </p>
        </div>
      </Container>
    </section>
  );
}
