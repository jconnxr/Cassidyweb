"use client";

import { useParams, notFound } from "next/navigation";
import Section from "@/components/Section";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/MotionWrapper";
import PageTransition from "@/components/PageTransition";
import { siteData, services, pawSpaPricing } from "@/lib/siteData";
import { siteImages } from "@/lib/images";

export default function ServiceDetailPage() {
  const params = useParams();
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const isPawSpa = service.slug === "paw-spa";

  return (
    <PageTransition>
      {/* Service Hero */}
      <section className="bg-brand-cream">
        <div className="container-wide section-padding py-16 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn direction="right">
              <div className="max-w-xl">
                <span className="text-sm font-medium uppercase tracking-wider text-brand-sage">
                  Service
                </span>
                <h1 className="mt-2 text-4xl font-display font-bold tracking-tight text-brand-charcoal md:text-5xl">
                  {service.title}
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-brand-muted">
                  {service.description}
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button href="/contact" size="lg">
                    Schedule a Free Meet &amp; Greet
                  </Button>
                  <Button href={siteData.phoneHref} variant="outline" size="lg">
                    <PhoneIcon />
                    Call Now
                  </Button>
                </div>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.15}>
              {/* Paw Spa uses /public/images/paw-spa-hero.jpg */}
              <ImagePlaceholder
                label={service.imagePlaceholder}
                src={isPawSpa ? siteImages.pawSpaHero : service.imageSrc}
                aspectRatio="hero"
                position={isPawSpa ? "top" : "center"}
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <Section background="warmWhite" narrow>
        <div className="grid gap-10 md:grid-cols-2">
          <FadeIn>
            <div>
              <h2 className="text-2xl font-display font-semibold text-brand-charcoal md:text-3xl">
                What&apos;s Included
              </h2>
              <ul className="mt-6 space-y-3">
                {service.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-sage"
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
                    <span className="text-brand-muted">{item}</span>
                  </li>
                ))}
              </ul>

              {isPawSpa && (
                <div className="mt-6 rounded-xl border border-brand-sage/20 bg-brand-sage/5 p-4">
                  <p className="text-sm text-brand-muted">
                    Ask about what&apos;s best for your pet. Every animal is
                    different, and services can be tailored to their comfort.
                  </p>
                </div>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div>
              <h2 className="text-2xl font-display font-semibold text-brand-charcoal md:text-3xl">
                A Good Fit For
              </h2>
              <ul className="mt-6 space-y-3">
                {service.goodFit.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-coral"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                      />
                    </svg>
                    <span className="text-brand-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Paw Spa Pricing */}
      {isPawSpa && (
        <Section background="cream" narrow>
          <FadeIn>
            <div className="mx-auto max-w-md">
              <h2 className="text-center text-2xl font-display font-semibold text-brand-charcoal md:text-3xl">
                Paw Spa Pricing
              </h2>
              <div className="mt-8 overflow-hidden rounded-2xl border border-brand-cream-dark/50 bg-white">
                {pawSpaPricing.map((item, i) => (
                  <div
                    key={item.label}
                    className={`flex items-center justify-between px-6 py-4 ${
                      i < pawSpaPricing.length - 1
                        ? "border-b border-brand-cream-dark/40"
                        : ""
                    }`}
                  >
                    <span className="font-medium text-brand-charcoal">
                      {item.label}
                    </span>
                    <span className="font-display font-semibold text-brand-sage">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </Section>
      )}

      {/* What to Expect */}
      <Section background={isPawSpa ? "warmWhite" : "cream"} narrow>
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-display font-semibold text-brand-charcoal md:text-3xl">
              What to Expect
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-muted">
              {service.whatToExpect}
            </p>
          </div>
        </FadeIn>
      </Section>

      {/* CTA */}
      <section className="bg-brand-sage">
        <div className="container-wide section-padding py-16 text-center md:py-20">
          <FadeIn>
            <h2 className="text-3xl font-display font-semibold text-white md:text-4xl">
              {isPawSpa ? "Want the Paw Spa Menu?" : "Ready to get started?"}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-white/80">
              {isPawSpa
                ? "Message or call and I'll help you pick the right option for your pet."
                : "Reach out to chat about your pet's needs or schedule a visit."}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="secondary" size="lg">
                Schedule a Free Meet &amp; Greet
              </Button>
              <Button
                href={siteData.phoneHref}
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-brand-sage"
              >
                <PhoneIcon />
                Call Now
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
      />
    </svg>
  );
}
