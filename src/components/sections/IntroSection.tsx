"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal, ParallaxImage } from "@/components/home/motion";

interface IntroSectionProps {
  onNavigateServices: () => void;
}

export default function IntroSection({ onNavigateServices }: IntroSectionProps) {
  return (
    <section id="about" className="bg-[#F3EFE7] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel tone="dark">Building strategic partnerships</SectionLabel>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <LineReveal
              as="h2"
              indent="10%"
              className="text-[2.4rem] leading-[1.08] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "Connecting Business to the " }, { t: "Right Partners", gold: true }]}
            />
            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <LineReveal
                as="p"
                className="text-[15px] leading-relaxed text-neutral-600"
                text="Visions Management is a strategic partnership agency that designs, develops, and manages partnerships between brands, businesses, and communities. We don’t simply make introductions—we build strategic collaborations that create long-term business value."
              />
              <div className="sm:self-end">
                <button
                  onClick={onNavigateServices}
                  className="group flex w-full items-center justify-between border-b border-[#171717]/20 py-4 text-left text-lg transition-colors hover:text-[#9A7442]"
                >
                  Explore services
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative mt-20 sm:mt-28">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=60&w=1800"
            alt="Visions Management Strategic Partnership Meeting"
            className="aspect-[4/3] w-full sm:aspect-[21/9]"
            amount={8}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <h3 className="absolute bottom-6 left-6 text-2xl text-white sm:bottom-10 sm:left-10 sm:text-4xl">
            Connecting Your Business
          </h3>
        </div>
      </div>
    </section>
  );
}
