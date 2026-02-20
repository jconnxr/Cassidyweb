"use client";

import Section, { SectionHeader } from "@/components/Section";
import Button from "@/components/Button";
import Card from "@/components/Card";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/MotionWrapper";
import PageTransition from "@/components/PageTransition";
import { siteImages } from "@/lib/images";
import {
  siteData,
  services,
  trustBadges,
  safetyReasons,
  howItWorks,
  aboutContent,
} from "@/lib/siteData";

export default function HomePage() {
  return (
    <PageTransition>
      {/* ═══ HERO ═══ */}
      <section className="relative overflow-hidden bg-brand-cream">
        <div className="container-wide section-padding py-16 md:py-24 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeIn direction="right">
              <div className="max-w-xl">
                <h1 className="text-4xl font-display font-bold leading-tight tracking-tight text-brand-charcoal md:text-5xl lg:text-[3.5rem]">
                  Loving, Reliable Pet Care in Tyler, Texas
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-brand-muted md:text-xl">
                  Pet sitting, dog walking, and gentle paw spa care — with CPR &amp;
                  First Aid training and real vet-clinic experience.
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
                <p className="mt-4 text-sm text-brand-muted">
                  Free meet &amp; greet available — I&apos;d love to learn about your pet.
                </p>
              </div>
            </FadeIn>
            <FadeIn direction="left" delay={0.15}>
              {/* Primary hero: /public/images/cassidy-hero.jpg */}
              <ImagePlaceholder
                label="Cassidy holding dog (portrait-style)"
                src={siteImages.cassidyHero}
                aspectRatio="hero"
              />
            </FadeIn>
          </div>
        </div>
        <div className="absolute -bottom-6 -left-6 opacity-[0.04]">
          <svg width="160" height="160" viewBox="0 0 32 32" fill="currentColor" className="text-brand-sage">
            <circle cx="10" cy="6" r="3" />
            <circle cx="22" cy="6" r="3" />
            <circle cx="5" cy="14" r="3" />
            <circle cx="27" cy="14" r="3" />
            <ellipse cx="16" cy="22" rx="7" ry="6" />
          </svg>
        </div>
      </section>

      {/* ═══ TRUST STRIP ═══ */}
      <section className="border-y border-brand-cream-dark/50 bg-white">
        <div className="container-wide section-padding py-6">
          <StaggerChildren className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {trustBadges.map((badge) => (
              <StaggerItem key={badge.label}>
                <div className="flex items-center gap-3 rounded-xl px-3 py-2">
                  <TrustIcon type={badge.icon} />
                  <span className="text-sm font-medium text-brand-charcoal">
                    {badge.label}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ═══ SERVICES SNAPSHOT ═══ */}
      <Section background="warmWhite">
        <SectionHeader
          title="How Can I Help?"
          subtitle="From daily walks to cozy at-home visits, here's what I offer."
        />
        <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <StaggerItem key={service.slug}>
              <Card href={`/services/${service.slug}`} className="h-full">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-sage/10">
                  <ServiceIcon slug={service.slug} />
                </div>
                <h3 className="text-lg font-display font-semibold text-brand-charcoal">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {service.shortDescription}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-brand-sage">
                  Learn more &rarr;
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

      {/* ═══ HOW IT WORKS ═══ */}
      <Section background="cream">
        <SectionHeader
          title="How It Works"
          subtitle="Getting started is simple — here's what to expect."
        />
        <StaggerChildren className="grid gap-8 md:grid-cols-3">
          {howItWorks.map((step) => (
            <StaggerItem key={step.step}>
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-sage text-xl font-bold text-white">
                  {step.step}
                </div>
                <h3 className="text-lg font-display font-semibold text-brand-charcoal">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* ═══ ABOUT PREVIEW ═══ */}
      <Section background="warmWhite">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn direction="right">
            <ImagePlaceholder
              label="Cassidy photo"
              src={siteImages.aboutCassidy}
              aspectRatio="portrait"
            />
          </FadeIn>
          <FadeIn direction="left" delay={0.1}>
            <div>
              <h2 className="text-3xl font-display font-semibold tracking-tight md:text-4xl">
                Meet Cassidy
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-brand-muted">
                {aboutContent.intro}
              </p>
              <p className="mt-4 leading-relaxed text-brand-muted">
                {aboutContent.story}
              </p>
              <Button href="/about" variant="outline" className="mt-6">
                More About Me &rarr;
              </Button>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* ═══ WHY PET PARENTS FEEL SAFE ═══ */}
      <Section background="cream">
        <SectionHeader
          title="Why Pet Parents Feel Safe"
        />
        <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {safetyReasons.map((reason) => (
            <StaggerItem key={reason.title}>
              <Card hoverable={false} className="h-full">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sage/10">
                  <SafetyIcon type={reason.icon} />
                </div>
                <h3 className="text-base font-display font-semibold text-brand-charcoal">
                  {reason.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {reason.description}
                </p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* ═══ FINAL CTA BAND ═══ */}
      <section className="bg-brand-sage">
        <div className="container-wide section-padding py-16 text-center md:py-20">
          <FadeIn>
            <h2 className="text-3xl font-display font-semibold text-white md:text-4xl">
              Want to meet first? Let&apos;s talk.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-white/80">
              I&apos;d love to hear about your pet and how I can help.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" variant="secondary" size="lg">
                Schedule a Free Meet &amp; Greet
              </Button>
              <Button href={siteData.phoneHref} variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-brand-sage">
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
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}

function TrustIcon({ type }: { type: string }) {
  const cls = "h-5 w-5 text-brand-sage flex-shrink-0";
  switch (type) {
    case "shield":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      );
    case "clinic":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      );
    case "heart":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
        </svg>
      );
    case "clock":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        </svg>
      );
    default:
      return null;
  }
}

function SafetyIcon({ type }: { type: string }) {
  const cls = "h-5 w-5 text-brand-sage";
  switch (type) {
    case "shield":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      );
    case "clinic":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      );
    case "calendar":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
        </svg>
      );
    case "camera":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
        </svg>
      );
    case "heart":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      );
    default:
      return null;
  }
}

function ServiceIcon({ slug }: { slug: string }) {
  const cls = "h-6 w-6 text-brand-sage";
  switch (slug) {
    case "pet-sitting":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      );
    case "dog-walking":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
      );
    case "paw-spa":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
        </svg>
      );
    case "pet-waste-removal":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
        </svg>
      );
    default:
      return null;
  }
}
