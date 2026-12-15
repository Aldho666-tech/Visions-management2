"use client";

import React from "react";
import Reveal from "@/components/ui/GsapSlideUpText";
import { LineReveal, ParallaxImage, RowReveal } from "./motion";
import { SectionLabel } from "./ui";

const steps = [
  { title: "Guest Places an Order", desc: "Guest contacts the Visions Admin to place an order and claim the partnership discount." },
  {
    title: "Payment & Delivery Confirmation",
    desc: "Admin confirms: (a) preferred payment method (cash or bank transfer), (b) delivery address, (c) estimated delivery fee (Gojek, Grab, or other courier).",
  },
  { title: "Order Sent to Partner", desc: "Visions Admin forwards the complete order details to the partner." },
  {
    title: "Partner Confirmation",
    desc: "Partner confirms: (a) product availability, (b) order acceptance, (c) estimated preparation time (if applicable).",
  },
  {
    title: "Order Fulfillment",
    desc: "Partner prepares the order; order is delivered to the guest via Gojek, Grab, or another agreed delivery service.",
  },
  {
    title: "Payment Verification",
    desc: "Visions Admin verifies payment received (cash or bank transfer) and records the completed transaction.",
  },
  {
    title: "Monthly Reporting",
    desc: "Visions Admin prepares a monthly report covering: total orders, total sales value, discounts provided, payment reconciliation, and any outstanding issues.",
  },
];

export default function HomeProcess() {
  return (
    <section id="process" className="bg-[#F3EFE7] py-24 text-[#171717] sm:py-32">
      <div className="mx-auto grid max-w-[1360px] gap-12 px-5 sm:px-10 lg:grid-cols-12">
        {/* left: label + small photo that stays in view */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <SectionLabel tone="dark">How it works</SectionLabel>
            <ParallaxImage
              src="/images/card-forketta-1.jpg"
              className="mt-10 hidden aspect-[3/4] w-full max-w-[240px] lg:block"
              amount={8}
            />
          </div>
        </div>

        <div className="lg:col-span-8 lg:col-start-5">
          <LineReveal
            as="h2"
            className="text-[2.2rem] leading-[1.1] tracking-[-0.02em] sm:text-5xl lg:text-[3.4rem]"
            segments={[{ t: "How the " }, { t: "partnership", gold: true }, { t: " works" }]}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-700"
              text="Every guest order follows a simple, transparent process—from placing an order and confirming payment to delivery and monthly reporting."
            />
            <LineReveal
              as="p"
              className="text-[15px] leading-relaxed text-neutral-500"
              text="Visions coordinates between guests and partners at every step, so each side always knows what happens next."
            />
          </div>

          <ol className="mt-14 border-b border-[#171717]/15">
            {steps.map((s, i) => (
              <li key={s.title}>
                <RowReveal className="grid gap-2 py-6 sm:grid-cols-[4rem_minmax(0,16rem)_1fr] sm:gap-6">
                  <span data-part className="text-xs tabular-nums text-[#9A7442]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 data-part className="text-lg leading-snug sm:text-xl">
                    {s.title}
                  </h3>
                  <p data-part className="text-sm leading-relaxed text-neutral-600">
                    {s.desc}
                  </p>
                </RowReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
