
"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

export default function ContactInformationSection() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      "Your form is ready for backend integration. No message has been sent yet."
    );
  }

  return (
    <section className="bg-cream py-12 sm:py-16">
      <Container>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
            Get in Touch
          </p>
          <h2 className="font-heading text-2xl font-bold text-charcoal sm:text-3xl">
            How Can We Help You?
          </h2>
          <p className="mt-3 max-w-2xl text-xs leading-6 text-muted sm:text-sm">
            Whether you&apos;re interested in admission, have a question about
            our school or simply want to learn more, we&apos;re happy to hear
            from you.
          </p>
        </div>

        <div className="grid grid-cols-[0.85fr_1.15fr] items-start gap-4 sm:gap-10">
          <aside className="rounded-xl bg-forest-deep p-4 text-white sm:p-7">
            <h3 className="font-heading text-lg font-bold sm:text-2xl">
              Contact Information
            </h3>

            <p className="mt-2 text-[10px] leading-5 text-white/75 sm:text-sm sm:leading-6">
              Find us in Umuahia, Abia State, Nigeria.
            </p>

            <div className="mt-6 space-y-5 sm:mt-8">
              <div className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold sm:size-10">
                  <span aria-hidden="true">⌖</span>
                </span>
                <div>
                  <h4 className="text-xs font-bold sm:text-sm">Our Location</h4>
                  <p className="mt-1 text-[10px] leading-5 text-white/75 sm:text-sm">
                    Umuahia, Abia State, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold sm:size-10">
                  <span aria-hidden="true">✉</span>
                </span>
                <div>
                  <h4 className="text-xs font-bold sm:text-sm">
                    General Enquiries
                  </h4>
                  <p className="mt-1 text-[10px] leading-5 text-white/75 sm:text-sm">
                    Use the enquiry form to reach the school.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-gold sm:size-10">
                  <span aria-hidden="true">✦</span>
                </span>
                <div>
                  <h4 className="text-xs font-bold sm:text-sm">
                    Admissions
                  </h4>
                  <p className="mt-1 text-[10px] leading-5 text-white/75 sm:text-sm">
                    Enquire about Nursery, Primary and Secondary admission.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="space-y-3 rounded-xl border border-border bg-white p-3 sm:space-y-4 sm:p-7"
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="contact-name" className="mb-1 block text-[10px] font-semibold text-charcoal sm:text-xs">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-border px-2 py-2 text-xs outline-none focus:border-forest sm:px-3 sm:py-3 sm:text-sm"
                  placeholder="Full name"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="mb-1 block text-[10px] font-semibold text-charcoal sm:text-xs">
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  className="w-full rounded-lg border border-border px-2 py-2 text-xs outline-none focus:border-forest sm:px-3 sm:py-3 sm:text-sm"
                  placeholder="Phone number"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1 block text-[10px] font-semibold text-charcoal sm:text-xs">
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-border px-2 py-2 text-xs outline-none focus:border-forest sm:px-3 sm:py-3 sm:text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1 block text-[10px] font-semibold text-charcoal sm:text-xs">
                Subject
              </label>
              <select
                id="contact-subject"
                name="subject"
                required
                defaultValue=""
                className="w-full rounded-lg border border-border bg-white px-2 py-2 text-xs outline-none focus:border-forest sm:px-3 sm:py-3 sm:text-sm"
              >
                <option value="" disabled>Select an enquiry</option>
                <option>Admissions</option>
                <option>Academic Information</option>
                <option>School Visit</option>
                <option>General Enquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1 block text-[10px] font-semibold text-charcoal sm:text-xs">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                className="w-full resize-y rounded-lg border border-border px-2 py-2 text-xs outline-none focus:border-forest sm:px-3 sm:py-3 sm:text-sm"
                placeholder="Write your message here..."
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gold px-5 py-3 text-xs font-bold text-charcoal transition-colors hover:bg-yellow-400 sm:text-sm"
            >
              Send Message
            </button>

            {message && (
              <p role="status" className="text-xs leading-5 text-muted">
                {message}
              </p>
            )}
          </form>
        </div>
      </Container>
    </section>
  );
}
