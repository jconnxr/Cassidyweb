"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  children: ReactNode;
  className?: string;
  background?: "white" | "cream" | "sage" | "warmWhite";
  id?: string;
  narrow?: boolean;
}

const bgClasses = {
  white: "bg-white",
  cream: "bg-brand-cream",
  sage: "bg-brand-sage text-white",
  warmWhite: "bg-brand-warmWhite",
};

export default function Section({
  children,
  className = "",
  background = "warmWhite",
  id,
  narrow = false,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${bgClasses[background]} ${className}`}>
      <div className={`section-padding ${narrow ? "container-narrow" : "container-wide"}`}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className = "",
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      className={`mb-12 ${centered ? "text-center" : ""} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-3xl font-display font-semibold tracking-tight md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg text-brand-muted leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
