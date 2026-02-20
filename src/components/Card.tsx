"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

interface CardProps {
  children: ReactNode;
  href?: string;
  className?: string;
  hoverable?: boolean;
}

export default function Card({
  children,
  href,
  className = "",
  hoverable = true,
}: CardProps) {
  const cardClasses = `rounded-2xl bg-white p-6 shadow-sm border border-brand-cream-dark/50 ${
    hoverable ? "transition-shadow duration-200 hover:shadow-md" : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className="block">
        <motion.div
          className={cardClasses}
          whileHover={hoverable ? { y: -4 } : undefined}
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.div>
      </Link>
    );
  }

  return <div className={cardClasses}>{children}</div>;
}
