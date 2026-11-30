"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";
import { LineReveal, ParallaxImage } from "./motion";
import { LinkRow, SectionLabel } from "./ui";

export default function HomeIntro() {
  return (
    <section id="about" className="bg-[#171717] pb-24 pt-24 text-[#F3EFE7] sm:pb-32 sm:pt-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Image sits off-centre to the right, like an editorial spread */}
        <div className="grid lg:grid-cols-12">
          <ParallaxImage
            src="/images/hero-poster.jpg"
            alt="Seafood paella served on the lawn at Akua Mediterranean, Jimbaran"
            className="aspect-[16/10] w-full lg:col-span-8 lg:col-start-4"
            amount={8}
          />
        </div>

        <div className="mt-16 grid gap-10 sm:mt-24 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel>Introduction</SectionLabel>
          </div>

          <div className="lg:col-span-8 lg:col-start-4">
            <LineReveal
              as="h2"
              indent="12%"
              className="text-[1.9rem] leading-[1.18] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]"
              segments={[
                { t: "Visions Management is a " },
                { t: "strategic partnership agency", gold: true },
                { t: " that designs, develops, and manages partnerships between brands, businesses, and communities." },
              ]}
            />

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <LineReveal
                as="p"
                className="max-w-sm text-[15px] leading-relaxed text-neutral-400"
                text="We don’t simply make introductions—we build strategic collaborations that create long-term business value for every partner involved."
              />
              <Reveal delay={0.15} className="self-end">
                <LinkRow href="/about">Discover Visions</LinkRow>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
