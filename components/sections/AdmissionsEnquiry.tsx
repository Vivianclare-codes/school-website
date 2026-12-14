
"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";

export default function AdmissionsEnquiry() {
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(
      "This enquiry form is ready for backend integration. No enquiry has been sent yet."
    );
  }

  return (
    <section className="bg-cream py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-[1fr_1.1fr] items-start gap-5 sm:gap-12">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-forest">
              Take the First Step
            </p>
            <h2 className="font-heading text-xl font-bold leading-tight text-charcoal sm:text-3xl">
              Begin Your Child&apos;s Journey at Wellspring
            </h2>
            <p className="mt-3 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
              Have questions about admission? Share your details and let us
              know which class you are interested in.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-3 rounded-xl bg-white p-3 shadow-sm sm:space-y-4 sm:p-6"
          >
            <div>
              <label htmlFor="parent-name" className="mb-1 block text-xs font-semibold text-charcoal">
                Parent or Guardian&apos;s Name
              </label>
              <input
                id="parent-name"
                name="parentName"
                required
                className="w-full rounded-lg border border-border px-3 py-2 text-xs outline-none focus:border-forest sm:text-sm"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label htmlFor="parent-email" className="mb-1 block text-xs font-semibold text-charcoal">
                Email Address
              </label>
              <input
                id="parent-email"
                name="email"
                type="email"
                required
                className="w-full rounded-lg border border-border px-3 py-2 text-xs outline-none focus:border-forest sm:text-sm"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="parent-phone" className="mb-1 block text-xs font-semibold text-charcoal">
                Phone Number
              </label>
              <input
                id="parent-phone"
                name="phone"
                type="tel"
                required
                className="w-full rounded-lg border border-border px-3 py-2 text-xs outline-none focus:border-forest sm:text-sm"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label htmlFor="applicant-class" className="mb-1 block text-xs font-semibold text-charcoal">
                Class of Interest
              </label>
              <select
                id="applicant-class"
                name="class"
                required
                defaultValue=""
                className="w-full rounded-lg border border-border bg-white px-3 py-2 text-xs outline-none focus:border-forest sm:text-sm"
              >
                <option value="" disabled>
                  Select a level
                </option>
                <option>Nursery</option>
                <option>Primary</option>
                <option>Secondary</option>
              </select>
            </div>

            <div>
              <label htmlFor="enquiry-message" className="mb-1 block text-xs font-semibold text-charcoal">
                Your Message
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={3}
                className="w-full resize-y rounded-lg border border-border px-3 py-2 text-xs outline-none focus:border-forest sm:text-sm"
                placeholder="How can we help?"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-gold px-5 py-3 text-xs font-bold text-charcoal transition-colors hover:bg-yellow-400 sm:text-sm"
            >
              Submit Enquiry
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
