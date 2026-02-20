"use client";

import Section from "@/components/Section";
import Button from "@/components/Button";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/MotionWrapper";
import PageTransition from "@/components/PageTransition";
import { siteData, aboutContent } from "@/lib/siteData";
import { siteImages } from "@/lib/images";

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-brand-cream">
        <div className="container-wide section-padding py-16 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn direction="right">
              <div className="max-w-xl">
                <span className="text-sm font-medium uppercase tracking-wider text-brand-sage">
                  About
                </span>
                <h1 className="mt-2 text-4xl font-display font-bold tracking-tight text-brand-charcoal md:text-5xl">
                  Hi, I&apos;m Cassidy
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-brand-muted">
                  {aboutContent.intro}
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.15}>
              <ImagePlaceholder
                label="Photo of Cassidy with pets"
                src={siteImages.aboutCassidy}
                aspectRatio="portrait"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Story */}
      <Section background="warmWhite" narrow>
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <h2 className="text-3xl font-display font-semibold text-brand-charcoal md:text-4xl">
              My Story
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-muted">
              {aboutContent.story}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-brand-muted">
              {aboutContent.closing}
            </p>
          </FadeIn>
        </div>
      </Section>

      {/* Credentials */}
      <Section background="cream" narrow>
        <FadeIn>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-display font-semibold text-brand-charcoal md:text-4xl">
              Experience &amp; Certifications
            </h2>
            <StaggerChildren className="mt-8 space-y-4">
              {aboutContent.credentials.map((credential, i) => (
                <StaggerItem key={i}>
                  <div className="flex items-start gap-4 rounded-xl bg-white p-5 shadow-sm">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-sage/10">
                      <svg
                        className="h-5 w-5 text-brand-sage"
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
                    <span className="pt-2 text-lg text-brand-charcoal">
                      {credential}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerChildren>
          </div>
        </FadeIn>
      </Section>

      {/* Gallery */}
      <Section background="warmWhite" narrow>
        <FadeIn>
          <h2 className="mb-8 text-center text-3xl font-display font-semibold text-brand-charcoal md:text-4xl">
            Life with Paws
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ImagePlaceholder label="Dog gallery photo 1" src={siteImages.gallery2} aspectRatio="square" />
            <ImagePlaceholder label="Dog gallery photo 2" src={siteImages.gallery3} aspectRatio="square" />
            <ImagePlaceholder label="Dog gallery photo 3" src={siteImages.gallery4} aspectRatio="square" />
          </div>
        </FadeIn>
      </Section>

      {/* CTA */}
      <section className="bg-brand-sage">
        <div className="container-wide section-padding py-16 text-center md:py-20">
          <FadeIn>
            <h2 className="text-3xl font-display font-semibold text-white md:text-4xl">
              I&apos;d love to meet your pet
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-white/80">
              Let&apos;s chat about what your furry friend needs. No pressure,
              just good conversation.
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
