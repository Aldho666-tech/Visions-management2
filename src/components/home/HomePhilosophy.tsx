"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";
import { LineReveal, ParallaxImage } from "./motion";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { LinkRow, SectionLabel } from "./ui";

export default function HomePhilosophy() {
  return (
    <section id="philosophy" className="bg-[#1F1C19] py-24 text-[#F3EFE7] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionLabel>Our philosophy</SectionLabel>
          </div>
          <div className="lg:col-span-8">
            <LineReveal
              as="h2"
              indent="12%"
              className="text-[2.2rem] leading-[1.12] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]"
              segments={[{ t: "Your business " }, { t: "buddies", gold: true }]}
            />

            <div className="mt-10 max-w-2xl">
              <ScrollReveal
                baseOpacity={0.18}
                enableBlur
                blurStrength={3}
                baseRotation={0}
                containerClassName="my-0!"
                textClassName="font-normal! font-display text-2xl! sm:text-[1.9rem]! leading-snug! text-neutral-200"
              >
                {"“We believe every business deserves a good buddy along the way. By working alongside brands, understanding their vision, and connecting them with the right people and opportunities, we help turn ideas into meaningful progress. As your business buddies, we’re here to work alongside you, bring ideas to life, and help your business find new ways to grow.”"}
              </ScrollReveal>
            </div>

            <div className="mt-12 max-w-2xl">
              <LinkRow href="/services">Explore our services</LinkRow>
              <LinkRow href="/partners">Meet our partners</LinkRow>
            </div>
          </div>
        </div>

        {/* staggered photo pair */}
        <div className="mt-20 grid grid-cols-12 gap-4 sm:mt-28 sm:gap-6">
          <ParallaxImage
            src="/images/card-akua-2.jpg"
            alt="Shared plates at Akua Mediterranean"
            className="col-span-5 aspect-[4/5] w-full sm:col-span-4 sm:col-start-1"
            amount={10}
          />
          <ParallaxImage
            src="/images/svc-bg-2.jpg"
            alt="Guests sharing a toast at Forketta"
            className="col-span-7 mt-16 aspect-[3/2] w-full sm:col-span-7 sm:col-start-6 sm:mt-32"
            amount={6}
          />
        </div>
      </div>
    </section>
  );
}
