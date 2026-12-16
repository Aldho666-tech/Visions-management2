"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/GsapSlideUpText";
import { LineReveal, ParallaxImage } from "./motion";
import { LinkRow } from "./ui";

interface HomeContactProps {
  onOpenProjectModal?: () => void;
}

export default function HomeContact({ onOpenProjectModal }: HomeContactProps) {
  return (
    <section id="contact-section" className="grid bg-[#E9E3D8] text-[#171717] lg:min-h-screen lg:grid-cols-2">
      <div className="relative min-h-[55vh] lg:min-h-0">
        <ParallaxImage
          src="/images/intro-akua.jpg"
          alt="Eggs benedict at Akua Mediterranean, South Kuta"
          className="absolute inset-0"
          amount={7}
          scale={1.15}
        />
      </div>

      <div className="flex items-center px-5 py-20 sm:px-10 lg:px-16 xl:px-24">
        <Reveal className="w-full max-w-md">
          <LineReveal
            as="h2"
            className="text-[2.2rem] leading-[1.1] tracking-[-0.02em] sm:text-[2.75rem]"
            text="Let’s build your next partnership"
          />
          <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">
            Ready to connect your business with the right partners? Reach out and let&apos;s explore
            what&apos;s possible together. We usually reply within one business day.
          </p>

          <div className="mt-10">
            <p className="text-xs uppercase tracking-[0.14em] text-neutral-500">Email</p>
            <a href="mailto:hello@visionsmanagement.id" className="mt-1 block text-xl hover:text-[#9A7442]">
              hello@visionsmanagement.id
            </a>
            <p className="mt-6 text-xs uppercase tracking-[0.14em] text-neutral-500">WhatsApp</p>
            <a
              href="https://wa.me/6288231319267"
              target="_blank"
              rel="noreferrer"
              className="mt-1 block text-xl hover:text-[#9A7442]"
            >
              +62 882-3131-9267
            </a>
          </div>

          <div className="mt-10">
            <LinkRow tone="dark" href="mailto:hello@visionsmanagement.id?subject=Discovery%20Call%20Request">
              Book a discovery call
            </LinkRow>
          </div>

          <button
            type="button"
            onClick={onOpenProjectModal}
            className="mt-8 inline-flex w-full items-center justify-between bg-[#171717] px-6 py-4 text-sm text-white transition-colors hover:bg-[#C79B63] hover:text-[#171717]"
          >
            Start your project
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
