"use client";

import React from "react";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal, RowReveal } from "@/components/home/motion";

const cards = [
  {
    id: "01",
    title: "Strategic Connections",
    desc: "We connect brands with the right businesses, communities, and industry to create valuable long-term collaborations.",
  },
  {
    id: "02",
    title: "End-to-End Execution",
    desc: "From planning to activation, we manage every stage with clear strategies, efficient execution, and measurable outcomes.",
  },
  {
    id: "03",
    title: "Long-Term Growth",
    desc: "Every partnership is designed to strengthen brand positioning, unlock new opportunities, and support long-term commercial success.",
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="bg-[#F3EFE7] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel tone="dark">Our advantage</SectionLabel>
          </div>
          <div className="lg:col-span-5">
            <LineReveal
              as="h2"
              className="text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "Why Brands Choose, " }, { t: "VISIONS.", gold: true }]}
            />
          </div>
          <div className="lg:col-span-4 lg:pt-3">
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-600"
              text="We connect brands, communities, and businesses to create partnerships that deliver real commercial impact."
            />
          </div>
        </div>

        <div className="mt-16 grid gap-x-8 md:grid-cols-3">
          {cards.map((item) => (
            <RowReveal key={item.id} className="pb-10 pt-6" lineClassName="bg-[#171717]">
              <span data-part className="block text-xs tabular-nums text-[#9A7442]">
                {item.id}
              </span>
              <h3 data-part className="mt-6 text-2xl tracking-[-0.01em]">
                {item.title}
              </h3>
              <p data-part className="mt-3 text-[15px] leading-relaxed text-neutral-600">
                {item.desc}
              </p>
            </RowReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
