"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteData, navLinks } from "@/lib/siteData";
import { siteImages } from "@/lib/images";
import Button from "./Button";

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-brand-cream-dark/60 bg-brand-warmWhite/95 backdrop-blur-md">
        <div className="container-wide section-padding">
          <div className="flex h-16 items-center justify-between md:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5">
              <div className="relative h-9 w-9 flex-shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={siteImages.logo}
                  alt={`${siteData.businessName} logo`}
                  fill
                  className="object-cover"
                  sizes="36px"
                  priority
                />
              </div>
              <span className="text-lg font-display font-semibold text-brand-charcoal">
                {siteData.businessName}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-sage"
                >
                  {link.label}
                </Link>
              ))}
              <Button href="/contact" size="sm">
                Free Meet &amp; Greet
              </Button>
            </nav>

            {/* Mobile Toggle */}
            <button
              className="flex h-10 w-10 items-center justify-center rounded-xl text-brand-charcoal transition-colors hover:bg-brand-cream md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-brand-cream-dark/60 bg-brand-warmWhite md:hidden"
            >
              <nav className="flex flex-col gap-1 p-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-3 text-base font-medium text-brand-charcoal transition-colors hover:bg-brand-cream"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-3 flex gap-3 border-t border-brand-cream-dark/40 pt-3">
                  <Button href={siteData.phoneHref} variant="outline" size="sm" className="flex-1">
                    <PhoneIcon />
                    Call Now
                  </Button>
                  <Button href="/contact" size="sm" className="flex-1">
                    Meet &amp; Greet
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Sticky CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-cream-dark/60 bg-brand-warmWhite/95 backdrop-blur-md md:hidden">
        <div className="flex gap-3 px-4 py-3">
          <Button href={siteData.phoneHref} variant="outline" size="sm" className="flex-1">
            <PhoneIcon />
            Call Now
          </Button>
          <Button href="/contact" size="sm" className="flex-1">
            Meet &amp; Greet
          </Button>
        </div>
      </div>
    </>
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
