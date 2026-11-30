"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";
import { LineReveal, ParallaxImage } from "./motion";
import { LinkRow, SectionLabel } from "./ui";

const points = [
  {
    title: "Strategic Connections",
    desc: "We connect brands with the right businesses, communities, and industry to create valuable long-term collaborations.",
  },
  {
    title: "End-to-End Execution",
    desc: "From planning to activation, we manage every stage with clear strategies, efficient execution, and measurable outcomes.",
  },
  {
    title: "Long-Term Growth",
    desc: "Every partnership is designed to strengthen brand positioning, unlock new opportunities, and support long-term commercial success.",
  },
];

/** Half text / half photo. Photo on the right (Elementis puts it left). */
export default function HomeWhy() {
  return (
    <section id="why-us" className="grid bg-[#1F1C19] text-[#F3EFE7] lg:min-h-screen lg:grid-cols-2">
      <div className="order-2 flex flex-col justify-center px-5 py-20 sm:px-10 lg:order-1 lg:px-16 lg:py-24 xl:px-24">
        <SectionLabel>Why Visions</SectionLabel>
        <LineReveal
          as="h2"
          className="mt-8 text-[2.2rem] leading-[1.1] tracking-[-0.02em] sm:text-5xl"
          segments={[{ t: "Why brands choose " }, { t: "VISIONS.", gold: true }]}
        />
        <LineReveal
          as="p"
          className="mt-6 max-w-md text-[15px] leading-relaxed text-neutral-400"
          text="We connect brands, communities, and businesses to create partnerships that deliver real commercial impact."
        />

        <ol className="mt-12 border-t border-white/15">
          {points.map((p, i) => (
            <li key={p.title} className="border-b border-white/15">
              <Reveal delay={i * 0.06} className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6">
                <span className="pt-1 text-xs tabular-nums text-[#C79B63]">0{i + 1}</span>
                <div>
                  <h3 className="text-xl">{p.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">{p.desc}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-8 max-w-md">
          <LinkRow href="/services">Explore our services</LinkRow>
        </div>
      </div>

      <div className="relative order-1 min-h-[60vh] lg:order-2 lg:min-h-0">
        <ParallaxImage
          src="/images/card-forketta-1.jpg"
          alt="Signature seafood pizza at Forketta, Seminyak"
          className="absolute inset-0"
          amount={7}
          scale={1.15}
        />
      </div>
    </section>
  );
}
