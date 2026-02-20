"use client";

import Section, { SectionHeader } from "@/components/Section";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/MotionWrapper";
import PageTransition from "@/components/PageTransition";
import { siteData, services } from "@/lib/siteData";

export default function ServicesPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-brand-cream">
        <div className="container-wide section-padding py-16 md:py-20">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h1 className="text-4xl font-display font-bold tracking-tight text-brand-charcoal md:text-5xl">
                Our Services
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-brand-muted">
                From daily walks to relaxing spa sessions, every service is
                delivered with patience, care, and genuine love for your pet.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <Section background="warmWhite">
        <StaggerChildren className="grid gap-8 md:grid-cols-2">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <Card href={`/services/${service.slug}`} className="h-full">
                <ImagePlaceholder
                  label={service.imagePlaceholder}
                  src={service.imageSrc}
                  aspectRatio="video"
                  className="mb-5"
                  position={service.slug === "paw-spa" ? "top" : "center"}
                />
                <h2 className="text-xl font-display font-semibold text-brand-charcoal">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {service.description}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-brand-sage">
                  View details &rarr;
                </span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
        <FadeIn>
          <p className="mt-8 text-center text-sm text-brand-muted">
            Serving {siteData.serviceArea}.
          </p>
        </FadeIn>
      </Section>

      {/* Paw Spa Teaser */}
      <Section background="cream" narrow>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <FadeIn direction="right">
            <ImagePlaceholder label="Paw spa: Happy dog after bath" src="/images/dogs/dog1.jpg" aspectRatio="square" position="top" />
          </FadeIn>
          <FadeIn direction="left" delay={0.1}>
            <div>
              <span className="text-sm font-medium uppercase tracking-wider text-brand-sage">
                Featured
              </span>
              <h2 className="mt-2 text-3xl font-display font-semibold text-brand-charcoal">
                The Paw Spa Menu
              </h2>
              <p className="mt-4 leading-relaxed text-brand-muted">
                Baths, nail trims, ear cleaning, and more — all done gently and
                at your pet&apos;s pace. A relaxing experience they&apos;ll actually
                enjoy.
              </p>
              <Button href="/services/paw-spa" variant="primary" className="mt-6">
                See Paw Spa Details &rarr;
              </Button>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Pricing Approach */}
      <Section background="warmWhite" narrow>
        <FadeIn>
          <div className="mx-auto max-w-2xl rounded-2xl border border-brand-cream-dark/50 bg-white p-8 text-center md:p-10">
            <h2 className="text-2xl font-display font-semibold text-brand-charcoal">
              Pricing
            </h2>
            <p className="mt-4 leading-relaxed text-brand-muted">
              Pricing varies by pet, visit length, and add-ons. Reach out for a
              quick quote — I&apos;m happy to work with your needs and schedule.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button href="/contact">
                Schedule a Free Meet &amp; Greet
              </Button>
              <Button href={siteData.phoneHref} variant="outline">
                <PhoneIcon />
                Call Now
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>
    </PageTransition>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}
