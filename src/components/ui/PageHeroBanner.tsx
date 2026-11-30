"use client";

import React from "react";
import { LineReveal, ParallaxImage } from "@/components/home/motion";
import { SectionLabel } from "@/components/home/ui";

interface PageHeroBannerProps {
  category: string;
  title: string;
  highlightTitle?: string;
  subtitle?: React.ReactNode;
  imageUrl: string;
}

/** Inner-page banner: full-bleed photo with parallax, large title revealed line by line. */
export default function PageHeroBanner({ category, title, highlightTitle, subtitle, imageUrl }: PageHeroBannerProps) {
  const src = imageUrl.includes("images.unsplash.com")
    ? imageUrl.replace(/q=\d+/, "q=60").replace(/w=\d+/, "w=1600")
    : imageUrl;

  return (
    <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-[#171717] text-[#F3EFE7] sm:min-h-[78vh]">
      <ParallaxImage src={src} className="absolute inset-0" amount={8} scale={1.15} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/45 to-black/40" />
      <div className="absolute inset-x-0 -bottom-px h-1 bg-[#171717]" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-14 pt-36 sm:px-10 sm:pb-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            {category && <SectionLabel>{category.charAt(0) + category.slice(1).toLowerCase()}</SectionLabel>}
            <LineReveal
              as="h1"
              start="top 95%"
              end="top 60%"
              className="mt-6 text-[3rem] leading-[1] tracking-[-0.03em] sm:text-7xl lg:text-[6.5rem]"
              segments={[{ t: title + (highlightTitle ? " " : "") }, ...(highlightTitle ? [{ t: highlightTitle, gold: true }] : [])]}
            />
          </div>
          {subtitle && (
            <div className="lg:col-span-4 lg:col-start-9 lg:pb-3">
              {typeof subtitle === "string" ? (
                <LineReveal as="p" start="top 98%" end="top 70%" className="text-base leading-relaxed text-neutral-300" text={subtitle} />
              ) : (
                <p className="text-base leading-relaxed text-neutral-300 [&_br]:hidden">{subtitle}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
