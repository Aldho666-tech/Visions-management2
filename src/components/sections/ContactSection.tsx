"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/GsapSlideUpText";
import { SectionLabel } from "@/components/home/ui";
import { LineReveal, RowReveal } from "@/components/home/motion";

interface ContactSectionProps {
  onOpenProjectModal?: () => void;
}

const steps = [
  {
    step: "01",
    title: "Initial Inquiry",
    desc: "Send us a brief overview of your business and the type of partnership you're looking for.",
  },
  {
    step: "02",
    title: "Discovery Call",
    desc: "We schedule a 30–45 minute call to understand your goals, target audience, and partnership objectives.",
  },
  {
    step: "03",
    title: "Partnership Strategy",
    desc: "We develop a tailored strategy identifying the right partners, collaboration formats, and activation plan.",
  },
  {
    step: "04",
    title: "Activation & Management",
    desc: "We execute and manage the partnership end-to-end, tracking performance and reporting monthly.",
  },
];

export default function ContactSection({ onOpenProjectModal }: ContactSectionProps) {
  return (
    <section id="contact-section" className="bg-[#F3EFE7] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
        {/* Header */}
        <div className="grid gap-10 border-b border-[#171717]/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel tone="dark">Get in touch</SectionLabel>
          </div>
          <div className="lg:col-span-5">
            <LineReveal
              as="h2"
              className="text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-6xl"
              segments={[{ t: "Let’s Build Your " }, { t: "Next Partnership", gold: true }]}
            />
          </div>
          <div className="lg:col-span-4 lg:pt-3">
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-600"
              text="Ready to connect business with the right partners? Reach out to our team and let’s explore what’s possible together."
            />
          </div>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          {/* Direct channels */}
          <Reveal className="lg:col-span-5">
            <div className="bg-[#171717] p-8 text-[#F3EFE7] sm:p-10">
              <span className="text-[11px] tracking-[0.14em] text-[#C79B63]">DIRECT CHANNELS</span>
              <h3 className="mt-4 text-2xl sm:text-[1.75rem]">Contact Information</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Reach us directly via email or WhatsApp. We typically respond within 1 business day.
              </p>

              <dl className="mt-10 border-t border-white/15">
                <div className="border-b border-white/15 py-5">
                  <dt className="text-[11px] tracking-[0.14em] text-neutral-500">EMAIL INQUIRY</dt>
                  <dd className="mt-1.5">
                    <a href="mailto:hello@visionsmanagement.id" className="text-lg hover:text-[#C79B63] sm:text-xl">
                      hello@visionsmanagement.id
                    </a>
                  </dd>
                </div>
                <div className="border-b border-white/15 py-5">
                  <dt className="text-[11px] tracking-[0.14em] text-neutral-500">WHATSAPP DIRECT</dt>
                  <dd className="mt-1.5">
                    <a
                      href="https://wa.me/6288231319267"
                      target="_blank"
                      rel="noreferrer"
                      className="text-lg hover:text-[#C79B63] sm:text-xl"
                    >
                      +62 882-3131-9267
                    </a>
                  </dd>
                </div>
              </dl>

              <button
                onClick={onOpenProjectModal}
                className="mt-10 inline-flex w-full items-center justify-between bg-[#C79B63] px-6 py-4 text-xs tracking-[0.14em] text-[#171717] transition-colors hover:bg-[#F3EFE7]"
              >
                START YOUR PROJECT
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          {/* How we work */}
          <div className="lg:col-span-6 lg:col-start-7">
            <span className="text-[11px] tracking-[0.14em] text-[#9A7442]">HOW WE WORK</span>
            <LineReveal
              as="h3"
              className="mt-4 text-2xl leading-tight sm:text-[2rem]"
              text="From First Contact to Active Partnership"
            />
            <ol className="mt-10 border-b border-[#171717]/15">
              {steps.map((item) => (
                <li key={item.step}>
                  <RowReveal className="grid grid-cols-[3rem_1fr] gap-x-4 py-6 sm:grid-cols-[4rem_1fr]">
                    <span data-part className="pt-1 text-xs tabular-nums text-[#9A7442]">
                      {item.step}
                    </span>
                    <div data-part>
                      <h4 className="text-lg sm:text-xl">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-600">{item.desc}</p>
                    </div>
                  </RowReveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
