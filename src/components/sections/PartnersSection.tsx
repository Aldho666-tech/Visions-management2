"use client";

import React from "react";
import PartnerLogoLoop from "@/components/ui/PartnerLogoLoop";
import { partnerLogos } from "@/data/partners";
import { SectionLabel } from "@/components/home/ui";

interface PartnersSectionProps {
  hideHeader?: boolean;
}

export default function PartnersSection({ hideHeader = false }: PartnersSectionProps) {
  const brandLogos = partnerLogos;

  return (
    <section id="partners" className={`overflow-hidden bg-[#171717] text-[#F3EFE7] ${hideHeader ? "pb-16 pt-2 sm:pb-24 sm:pt-4" : "py-20 sm:py-28"}`}>
      {!hideHeader && (
        <div className="mx-auto mb-12 max-w-[1360px] px-5 sm:px-10">
          <SectionLabel>Trusted by partner brands &amp; clients</SectionLabel>
        </div>
      )}
      <div className="space-y-8">
        <PartnerLogoLoop logos={brandLogos} speed={65} direction="left" />
        <PartnerLogoLoop logos={[...brandLogos].reverse()} speed={50} direction="right" />
      </div>
    </section>
  );
}
