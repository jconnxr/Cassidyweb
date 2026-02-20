"use client";

import Link from "next/link";
import Image from "next/image";
import { siteData, navLinks, services } from "@/lib/siteData";
import { siteImages } from "@/lib/images";

export default function SiteFooter() {
  return (
    <footer className="border-t border-brand-cream-dark/60 bg-brand-cream pb-20 md:pb-0">
      <div className="container-wide section-padding py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={siteImages.logo}
                  alt={`${siteData.businessName} logo`}
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </div>
              <span className="font-display font-semibold text-brand-charcoal">
                {siteData.businessName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              Loving, reliable pet care in {siteData.location}. Pet sitting, dog
              walking, paw spa, and more.
            </p>
            <a
              href={siteData.phoneHref}
              className="mt-3 inline-block text-sm font-semibold text-brand-sage hover:text-brand-sage-dark"
            >
              {siteData.phone}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-charcoal">
              Pages
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-sage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-charcoal">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-brand-muted transition-colors hover:text-brand-sage"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-charcoal">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-brand-muted">
              <li>{siteData.serviceArea}</li>
              <li>
                <a
                  href={siteData.phoneHref}
                  className="transition-colors hover:text-brand-sage"
                >
                  {siteData.phone}
                </a>
              </li>
              <li>{siteData.availability}</li>
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-block text-sm font-medium text-brand-sage transition-colors hover:text-brand-sage-dark"
            >
              Schedule a Free Meet &amp; Greet &rarr;
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-brand-cream-dark/60 pt-6 text-center text-xs text-brand-muted">
          &copy; {new Date().getFullYear()} {siteData.businessName}. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
