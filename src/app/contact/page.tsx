"use client";

import { useState, FormEvent } from "react";
import Section from "@/components/Section";
import Button from "@/components/Button";
import { FadeIn } from "@/components/MotionWrapper";
import PageTransition from "@/components/PageTransition";
import { siteData } from "@/lib/siteData";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    petType: "",
    service: "",
    dates: "",
    notes: "",
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const inputCls =
    "w-full rounded-xl border border-brand-cream-dark bg-white px-4 py-3 text-brand-charcoal transition-colors focus:border-brand-sage focus:outline-none focus:ring-2 focus:ring-brand-sage/20";

  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-brand-cream">
        <div className="container-wide section-padding py-16 md:py-20">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-display font-bold tracking-tight text-brand-charcoal md:text-5xl">
                Schedule a Free Meet &amp; Greet
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-brand-muted">
                Tell me about your pet and what you need — I&apos;ll respond as
                soon as I can to confirm details.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Phone-First CTA */}
      <Section background="warmWhite" narrow>
        <FadeIn>
          <div className="mx-auto max-w-lg rounded-2xl border border-brand-cream-dark/50 bg-white p-8 text-center shadow-sm md:p-10">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-sage/10">
              <svg
                className="h-8 w-8 text-brand-sage"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-display font-semibold text-brand-charcoal">
              The quickest way to reach me
            </h2>
            <p className="mt-2 text-lg text-brand-muted">{siteData.phone}</p>
            <Button href={siteData.phoneHref} size="lg" className="mt-6">
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                />
              </svg>
              Call Now
            </Button>
            <p className="mt-3 text-xs text-brand-muted">
              Hours listed as 24 hours — response times may vary. Calling is
              fastest for urgent needs.
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* Booking Request Form */}
      <Section background="cream" narrow>
        <FadeIn>
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <h2 className="text-3xl font-display font-semibold text-brand-charcoal md:text-4xl">
                Request a Meet &amp; Greet
              </h2>
              <p className="mt-3 text-brand-muted">
                Fill out the form below and I&apos;ll follow up to confirm
                details and scheduling.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-10 rounded-2xl border border-brand-sage/20 bg-brand-sage/5 p-8 text-center md:p-10"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-sage">
                    <svg
                      className="h-7 w-7 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-brand-charcoal">
                    Request Received!
                  </h3>
                  <p className="mt-3 leading-relaxed text-brand-muted">
                    Thank you for reaching out! This is a meet &amp; greet
                    request — not a confirmed appointment. I&apos;ll follow up
                    shortly to confirm details and scheduling.
                  </p>
                  <p className="mt-4 text-sm text-brand-muted">
                    Need something sooner? Call me at{" "}
                    <a
                      href={siteData.phoneHref}
                      className="font-medium text-brand-sage hover:underline"
                    >
                      {siteData.phone}
                    </a>
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="mt-10 space-y-5"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Name + Phone */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={inputCls}
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                      >
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputCls}
                        placeholder="(903) 555-1234"
                      />
                    </div>
                  </div>

                  {/* Email (optional) */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                    >
                      Email Address{" "}
                      <span className="font-normal text-brand-muted">
                        (optional)
                      </span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="jane@example.com"
                    />
                  </div>

                  {/* Pet Type + Service */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="petType"
                        className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                      >
                        Pet Type
                      </label>
                      <select
                        id="petType"
                        name="petType"
                        value={formData.petType}
                        onChange={handleChange}
                        className={inputCls}
                      >
                        <option value="">Select...</option>
                        <option value="dog">Dog</option>
                        <option value="cat">Cat</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                      >
                        What Do You Need?
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={inputCls}
                      >
                        <option value="">Select...</option>
                        <option value="pet-sitting">Pet Sitting</option>
                        <option value="dog-walking">Dog Walking</option>
                        <option value="paw-spa">Paw Spa</option>
                        <option value="pet-waste-removal">
                          Pet Waste Removal
                        </option>
                        <option value="unsure">Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Days/Times */}
                  <div>
                    <label
                      htmlFor="dates"
                      className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                    >
                      Preferred Days / Times
                    </label>
                    <input
                      type="text"
                      id="dates"
                      name="dates"
                      value={formData.dates}
                      onChange={handleChange}
                      className={inputCls}
                      placeholder="e.g., March 10–14, weekday mornings"
                    />
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1.5 block text-sm font-medium text-brand-charcoal"
                    >
                      Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleChange}
                      className={`${inputCls} resize-none`}
                      placeholder="Tell me about your pet, special needs, or any questions..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Submit Request
                  </Button>

                  <p className="text-xs text-brand-muted">
                    This is a request — not a confirmed booking. I&apos;ll
                    follow up to confirm details.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeIn>
      </Section>

      {/* Service Area + Disclaimer */}
      <Section background="warmWhite" narrow>
        <FadeIn>
          <div className="mx-auto max-w-lg text-center">
            <h2 className="text-2xl font-display font-semibold text-brand-charcoal">
              Service Area
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">
              I proudly serve pet parents in{" "}
              <span className="font-medium text-brand-charcoal">
                Tyler, TX
              </span>{" "}
              and nearby areas. Not sure if you&apos;re in range? Just ask —
              I&apos;m happy to chat about it.
            </p>
            <p className="mt-4 text-xs text-brand-muted">
              Hours listed as 24 hours — response times may vary. Calling is
              fastest for urgent needs.
            </p>
          </div>
        </FadeIn>
      </Section>
    </PageTransition>
  );
}
