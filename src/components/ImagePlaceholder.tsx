"use client";

import Image from "next/image";

interface ImagePlaceholderProps {
  label: string;
  src?: string;
  aspectRatio?: "square" | "video" | "wide" | "portrait" | "hero";
  className?: string;
  fit?: "cover" | "contain";
  position?: "center" | "top" | "bottom";
}

const aspectClasses = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[21/9]",
  portrait: "aspect-[3/4]",
  hero: "aspect-[16/10]",
};

const positionClasses = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
};

export default function ImagePlaceholder({
  label,
  src,
  aspectRatio = "video",
  className = "",
  fit = "cover",
  position = "center",
}: ImagePlaceholderProps) {
  if (src) {
    const fitCls = fit === "contain" ? "object-contain" : "object-cover";
    return (
      <div
        className={`relative overflow-hidden rounded-2xl bg-brand-cream ${aspectClasses[aspectRatio]} ${className}`}
      >
        <Image
          src={src}
          alt={label}
          fill
          className={`${fitCls} ${positionClasses[position]}`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-brand-cream ${aspectClasses[aspectRatio]} ${className}`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <svg
          className="h-10 w-10 text-brand-sage/40"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
          />
        </svg>
        <span className="text-sm font-medium text-brand-muted/60">
          {label}
        </span>
      </div>
      <div className="absolute bottom-3 right-3 opacity-[0.07]">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" className="text-brand-sage">
          <circle cx="10" cy="6" r="3" />
          <circle cx="22" cy="6" r="3" />
          <circle cx="5" cy="14" r="3" />
          <circle cx="27" cy="14" r="3" />
          <ellipse cx="16" cy="22" rx="7" ry="6" />
        </svg>
      </div>
    </div>
  );
}
