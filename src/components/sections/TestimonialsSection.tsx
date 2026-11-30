"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";
import PartnerLogoLoop from "@/components/ui/PartnerLogoLoop";
import ScrollReveal from "@/components/reactbits/ScrollReveal";

export default function TestimonialsSection() {
  const clientLogos = [
    { name: "Balisabi", logo: "/partners/balisabi-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
    { name: "The Bowl", logo: "/partners/the-bowl-logo.png", className: "max-h-7 sm:max-h-8 max-w-[80px] sm:max-w-[95px]" },
    { name: "Gili Gili Fast Boat", logo: "/partners/gili-gili-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
    { name: "Barefoot Ritual", logo: "/partners/barefoot-ritual-logo.png", className: "max-h-10 sm:max-h-12 max-w-[50px] sm:max-w-[60px]" },
    { name: "Jade Villa One", logo: "/partners/jade-villa-one-logo.png", className: "max-h-5 sm:max-h-6 max-w-[135px] sm:max-w-[155px]" },
    { name: "Loomie", logo: "/partners/loomie-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
    { name: "Mem Bumi", logo: "/partners/membumi-logo.png", className: "max-h-7 sm:max-h-8 max-w-[90px] sm:max-w-[110px]" },
    { name: "Akua Mediteranian", logo: "/partners/akua-logo.png", className: "max-h-9 sm:max-h-10 max-w-[80px] sm:max-w-[95px]" },
    { name: "Pley", logo: "/partners/pley-logo.png", className: "max-h-7 sm:max-h-8 max-w-[95px] sm:max-w-[115px]" },
    { name: "Forketta", logo: "/partners/forketta-logo.png", className: "max-h-7 sm:max-h-8 max-w-[95px] sm:max-w-[115px]" },
    { name: "Tiny", logo: "/partners/tiny-logo.png", className: "max-h-10 sm:max-h-12 max-w-[45px] sm:max-w-[55px]" },
    { name: "Mangata", logo: "/partners/mangata-logo.png", className: "max-h-6 sm:max-h-7 max-w-[125px] sm:max-w-[150px]" },
  ];

  return (
    <section id="philosophy" className="bg-[#171717] py-20 text-[#F8F7F4] sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <span className="eyebrow text-[#C79B63]">Our philosophy</span>
          <h2 className="mt-5 text-3xl leading-[1.1] sm:text-5xl">
            Building partnerships that create lasting value
          </h2>
        </Reveal>
        <blockquote className="mt-10 border-l border-[#C79B63] pl-6 sm:pl-8">
          <ScrollReveal
            baseOpacity={0.15}
            enableBlur
            blurStrength={3}
            baseRotation={0}
            containerClassName="my-0!"
            textClassName="font-normal! font-display text-2xl! sm:text-[2rem]! leading-snug! text-neutral-100"
          >
            {"\u201CWe believe successful businesses don\u2019t grow alone. By connecting brands, businesses, and communities, we create strategic partnerships that strengthen networks, unlock new opportunities, and deliver measurable business value.\u201D"}
          </ScrollReveal>
        </blockquote>
      </div>

      <div className="mt-20 border-t border-white/10 pt-12">
        <p className="eyebrow px-5 text-center text-neutral-400">
          Our partners &amp; clients
        </p>
        <div className="mt-8">
          <PartnerLogoLoop logos={clientLogos} speed={55} />
        </div>
      </div>
    </section>
  );
}
