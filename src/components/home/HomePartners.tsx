"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";
import PartnerLogoLoop from "@/components/ui/PartnerLogoLoop";
import { partnerLogos } from "@/data/partners";
import { SectionLabel } from "./ui";
import { LineReveal, VelocityMarquee } from "./motion";

export default function HomePartners() {
  return (
    <section id="partners" className="overflow-hidden bg-[#171717] pb-20 pt-24 text-[#F3EFE7] sm:pb-28 sm:pt-32">
      <VelocityMarquee text="Partners & Clients" baseSpeed={45} />

      <div className="mx-auto mt-16 grid max-w-[1360px] gap-10 px-5 sm:mt-20 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel>Trusted by</SectionLabel>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:col-start-4">
          <LineReveal
            as="p"
            className="text-[15px] leading-relaxed text-neutral-300"
            text="Brands, businesses, and communities across Bali trust Visions to find the right partners and keep every collaboration running smoothly."
          />
          <LineReveal
            as="p"
            className="text-[15px] leading-relaxed text-neutral-500"
            text="Balisabi, The Bowl, Loomie, Mangata, Forketta, Akua Mediterranean, Gili Gili Fast Boat, Jade Villa One and more."
          />
        </div>
      </div>

      <div className="mt-16 space-y-6 sm:mt-20">
        <PartnerLogoLoop logos={partnerLogos} speed={60} direction="left" />
        <PartnerLogoLoop logos={[...partnerLogos].reverse()} speed={45} direction="right" />
      </div>
    </section>
  );
}
